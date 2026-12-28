import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ZoomOut, RotateCcw, Check, Crop, Move } from 'lucide-react';

export const CROP_RATIOS = [
  { id: '3:4', label: '3:4', desc: 'Portrait', value: 3 / 4 },
  { id: '1:1', label: '1:1', desc: 'Square', value: 1 },
  { id: '4:5', label: '4:5', desc: 'Editorial', value: 4 / 5 },
];

export function getImageAspectClass(ratio) {
  if (ratio === '3:4') return 'aspect-[3/4]';
  if (ratio === '4:5') return 'aspect-[4/5]';
  return 'aspect-square';
}

function clamp(val, min, max) {
  return Math.min(Math.max(val, min), max);
}

/**
 * Responsive interactive image cropper modal supporting 3:4, 1:1, and 4:5 ratios.
 * Works across mobile touchscreens, tablets, and desktop mice/trackpads.
 */
export default function ImageCropModal({
  isOpen,
  imageSrc,
  fileName = 'image.png',
  mimeType = 'image/png',
  initialAspect = '1:1',
  isDarkMode = false,
  allowSkipCrop = false,
  confirmLabel = 'Apply Crop & Continue',
  onConfirm,
  onSkipCrop,
  onCancel,
}) {
  const stageRef = useRef(null);
  const imgRef = useRef(null);
  const dragStateRef = useRef(null);

  const [aspectId, setAspectId] = useState(() =>
    CROP_RATIOS.some((r) => r.id === initialAspect) ? initialAspect : '1:1'
  );
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [naturalSize, setNaturalSize] = useState({ w: 0, h: 0 });
  const [stageSize, setStageSize] = useState({ w: 320, h: 320 });
  const [isApplying, setIsApplying] = useState(false);

  const activePreset = CROP_RATIOS.find((r) => r.id === aspectId) || CROP_RATIOS[1];

  // Reset crop state when opening a new image
  useEffect(() => {
    if (!isOpen) return;
    setAspectId(CROP_RATIOS.some((r) => r.id === initialAspect) ? initialAspect : '1:1');
    setZoom(1);
    setOffset({ x: 0, y: 0 });
    setNaturalSize({ w: 0, h: 0 });
    setIsApplying(false);
  }, [isOpen, imageSrc, initialAspect]);

  // Measure outer stage dynamically for responsive 100%-exact aspect frames on all viewports
  useEffect(() => {
    if (!isOpen) return;
    const el = stageRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setStageSize({ w: rect.width, h: rect.height });
      }
    };

    updateSize();
    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateSize);
      observer.observe(el);
      return () => observer.disconnect();
    }
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, [isOpen]);

  // Compute responsive crop frame size preserving exact activePreset.value
  const pad = 12;
  const availW = Math.max(140, stageSize.w - pad * 2);
  const availH = Math.max(140, stageSize.h - pad * 2);
  let frameW = availW;
  let frameH = frameW / activePreset.value;
  if (frameH > availH) {
    frameH = availH;
    frameW = frameH * activePreset.value;
  }

  const coverScale =
    naturalSize.w > 0 && naturalSize.h > 0
      ? Math.max(frameW / naturalSize.w, frameH / naturalSize.h)
      : 1;
  const effectiveScale = coverScale * zoom;
  const renderedW = naturalSize.w * effectiveScale;
  const renderedH = naturalSize.h * effectiveScale;
  const maxOffsetX = Math.max(0, (renderedW - frameW) / 2);
  const maxOffsetY = Math.max(0, (renderedH - frameH) / 2);

  const clampedX = clamp(offset.x, -maxOffsetX, maxOffsetX);
  const clampedY = clamp(offset.y, -maxOffsetY, maxOffsetY);

  // Keep offset inside valid bounds whenever ratio or zoom changes
  useEffect(() => {
    setOffset((prev) => {
      const nextX = clamp(prev.x, -maxOffsetX, maxOffsetX);
      const nextY = clamp(prev.y, -maxOffsetY, maxOffsetY);
      if (nextX === prev.x && nextY === prev.y) return prev;
      return { x: nextX, y: nextY };
    });
  }, [maxOffsetX, maxOffsetY]);

  const handleImageLoad = (e) => {
    const img = e.currentTarget;
    if (img.naturalWidth && img.naturalHeight) {
      setNaturalSize({ w: img.naturalWidth, h: img.naturalHeight });
    }
  };

  const handlePointerDown = (e) => {
    if (!naturalSize.w) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    dragStateRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: clampedX,
      originY: clampedY,
    };
  };

  const handlePointerMove = (e) => {
    const state = dragStateRef.current;
    if (!state || state.pointerId !== e.pointerId) return;
    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;
    setOffset({
      x: clamp(state.originX + dx, -maxOffsetX, maxOffsetX),
      y: clamp(state.originY + dy, -maxOffsetY, maxOffsetY),
    });
  };

  const handlePointerUp = (e) => {
    if (dragStateRef.current?.pointerId === e.pointerId) {
      e.currentTarget.releasePointerCapture?.(e.pointerId);
      dragStateRef.current = null;
    }
  };

  const handleWheelZoom = (e) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.12 : -0.12;
    setZoom((prev) => Number(clamp(prev + delta, 1, 3).toFixed(2)));
  };

  const handleResetFraming = () => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  };

  // Compute source crop rectangle in natural pixels for crisp canvas export & readout
  const computeSourceCrop = () => {
    if (!naturalSize.w || !naturalSize.h || effectiveScale <= 0) {
      return { sx: 0, sy: 0, sw: naturalSize.w || 1, sh: naturalSize.h || 1 };
    }
    const dxRendered = (renderedW - frameW) / 2 - clampedX;
    const dyRendered = (renderedH - frameH) / 2 - clampedY;
    const sw = clamp(frameW / effectiveScale, 1, naturalSize.w);
    const sh = clamp(frameH / effectiveScale, 1, naturalSize.h);
    const sx = clamp(dxRendered / effectiveScale, 0, Math.max(0, naturalSize.w - sw));
    const sy = clamp(dyRendered / effectiveScale, 0, Math.max(0, naturalSize.h - sh));
    return { sx, sy, sw, sh };
  };

  const { sx, sy, sw, sh } = computeSourceCrop();
  const outputWidth = Math.max(1, Math.round(sw));
  const outputHeight = Math.max(1, Math.round(outputWidth / activePreset.value));

  const handleConfirmCrop = async () => {
    const imgEl = imgRef.current;
    if (!imgEl || !naturalSize.w || isApplying) return;

    setIsApplying(true);
    try {
      const canvas = document.createElement('canvas');
      canvas.width = outputWidth;
      canvas.height = outputHeight;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        throw new Error('Could not initialize image crop canvas.');
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(imgEl, sx, sy, sw, sh, 0, 0, outputWidth, outputHeight);

      const lowerType = (mimeType || '').toLowerCase();
      const targetType =
        lowerType === 'image/png' || lowerType === 'image/webp' ? lowerType : 'image/jpeg';

      const croppedDataUrl = canvas.toDataURL(targetType, 0.92);

      await onConfirm?.({
        croppedDataUrl,
        aspectRatio: activePreset.id,
        width: outputWidth,
        height: outputHeight,
        fileName,
      });
    } finally {
      setIsApplying(false);
    }
  };

  if (!isOpen || !imageSrc) return null;

  const isRemoteHttp = /^https?:\/\//i.test(imageSrc);

  return (
    <AnimatePresence>
      <div
        data-lenis-prevent="true"
        className="fixed inset-0 z-[10000] flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md"
        onClick={onCancel}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          onClick={(e) => e.stopPropagation()}
          className={`w-full max-w-2xl max-h-[94dvh] flex flex-col rounded-2xl sm:rounded-3xl border shadow-2xl overflow-hidden ${
            isDarkMode
              ? 'bg-[#111318] border-white/15 text-white'
              : 'bg-[#fdfcf5] border-[#A30000]/25 text-stone-900'
          }`}
        >
          {/* Header */}
          <div
            className={`px-4 py-3 sm:px-6 sm:py-4 border-b flex items-center justify-between gap-3 shrink-0 ${
              isDarkMode ? 'border-white/10 bg-black/30' : 'border-black/10 bg-[#f5f5dd]/60'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className={`p-2 rounded-xl shrink-0 ${
                  isDarkMode ? 'bg-gold/15 text-gold' : 'bg-[#A30000]/10 text-[#A30000]'
                }`}
              >
                <Crop className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0">
                <h3
                  className={`text-sm sm:text-base font-bold truncate ${
                    isDarkMode ? 'text-white' : 'text-[#A30000]'
                  }`}
                  style={{ fontFamily: '"Mulish", sans-serif' }}
                >
                  Crop & Frame Image
                </h3>
                <p className="text-[11px] opacity-70 truncate">
                  Choose ratio (3:4, 1:1, or 4:5), drag to position, and continue
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onCancel}
              aria-label="Close cropper"
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors shrink-0 ${
                isDarkMode
                  ? 'bg-white/10 hover:bg-white/20 text-white'
                  : 'bg-black/5 hover:bg-black/10 text-stone-700'
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Aspect Ratio Selector Bar */}
          <div
            className={`px-4 py-2.5 sm:px-6 border-b flex flex-wrap items-center justify-between gap-2 shrink-0 ${
              isDarkMode ? 'border-white/10 bg-white/[0.02]' : 'border-black/5 bg-white/70'
            }`}
          >
            <div className="flex items-center gap-1.5 sm:gap-2">
              {CROP_RATIOS.map((preset) => {
                const isSelected = aspectId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setAspectId(preset.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs font-extrabold transition-all border cursor-pointer ${
                      isSelected
                        ? isDarkMode
                          ? 'bg-gold text-black border-gold shadow-md'
                          : 'bg-[#A30000] text-white border-[#A30000] shadow-md'
                        : isDarkMode
                        ? 'bg-white/5 border-white/15 text-white/80 hover:bg-white/10'
                        : 'bg-white border-black/15 text-stone-800 hover:border-[#A30000]'
                    }`}
                  >
                    <span>{preset.label}</span>
                    <span className="hidden xs:inline text-[10px] font-semibold opacity-75">
                      ({preset.desc})
                    </span>
                  </button>
                );
              })}
            </div>

            {naturalSize.w > 0 && (
              <span className="text-[11px] font-semibold opacity-65">
                {outputWidth} × {outputHeight} px
              </span>
            )}
          </div>

          {/* Interactive Responsive Crop Stage */}
          <div
            ref={stageRef}
            className={`relative w-full h-[36dvh] min-h-[220px] sm:h-[42dvh] max-h-[380px] flex items-center justify-center overflow-hidden px-3 py-3 ${
              isDarkMode ? 'bg-[#08090c]' : 'bg-stone-900/95'
            }`}
          >
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onWheel={handleWheelZoom}
              className="relative overflow-hidden rounded-2xl border-2 border-white/85 shadow-[0_0_0_9999px_rgba(0,0,0,0.55)] touch-none select-none cursor-grab active:cursor-grabbing bg-black"
              style={{
                width: `${Math.round(frameW)}px`,
                height: `${Math.round(frameH)}px`,
              }}
            >
              <img
                ref={imgRef}
                src={imageSrc}
                alt="Crop workspace"
                crossOrigin={isRemoteHttp ? 'anonymous' : undefined}
                draggable={false}
                onLoad={handleImageLoad}
                className="pointer-events-none select-none max-w-none max-h-none"
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  width: `${renderedW}px`,
                  height: `${renderedH}px`,
                  transform: `translate(calc(-50% + ${clampedX}px), calc(-50% + ${clampedY}px))`,
                }}
              />

              {/* Rule-of-thirds visual guide */}
              <div className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3">
                {[...Array(9)].map((_, idx) => (
                  <div key={idx} className="border border-white/15" />
                ))}
              </div>

              {/* Drag hint pill */}
              <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-sm text-[10px] font-semibold text-white/90 flex items-center gap-1 whitespace-nowrap">
                <Move className="w-3 h-3" />
                <span>Drag to adjust</span>
              </div>
            </div>
          </div>

          {/* Zoom Controls */}
          <div
            className={`px-4 py-3 sm:px-6 border-t flex items-center gap-3 shrink-0 ${
              isDarkMode ? 'border-white/10 bg-black/25' : 'border-black/10 bg-white/80'
            }`}
          >
            <button
              type="button"
              onClick={() => setZoom((z) => Number(clamp(z - 0.15, 1, 3).toFixed(2)))}
              aria-label="Zoom out"
              className={`p-1.5 rounded-lg border transition-colors ${
                isDarkMode
                  ? 'border-white/15 hover:bg-white/10 text-white'
                  : 'border-black/15 hover:bg-black/5 text-stone-800'
              }`}
            >
              <ZoomOut className="w-4 h-4" />
            </button>

            <input
              type="range"
              min="1"
              max="3"
              step="0.02"
              value={zoom}
              onChange={(e) => setZoom(parseFloat(e.target.value))}
              aria-label="Zoom level"
              className={`flex-1 h-1.5 rounded-lg cursor-pointer ${
                isDarkMode ? 'accent-yellow-400' : 'accent-[#A30000]'
              }`}
            />

            <button
              type="button"
              onClick={() => setZoom((z) => Number(clamp(z + 0.15, 1, 3).toFixed(2)))}
              aria-label="Zoom in"
              className={`p-1.5 rounded-lg border transition-colors ${
                isDarkMode
                  ? 'border-white/15 hover:bg-white/10 text-white'
                  : 'border-black/15 hover:bg-black/5 text-stone-800'
              }`}
            >
              <ZoomIn className="w-4 h-4" />
            </button>

            <span className="text-[11px] font-bold w-10 text-right tabular-nums opacity-80">
              {zoom.toFixed(1)}×
            </span>

            <button
              type="button"
              onClick={handleResetFraming}
              title="Reset zoom and position"
              className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-bold flex items-center gap-1 transition-colors ${
                isDarkMode
                  ? 'border-white/15 hover:bg-white/10 text-white/80'
                  : 'border-black/15 hover:bg-black/5 text-stone-700'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>

          {/* Footer Action Buttons */}
          <div
            className={`px-4 py-3 sm:px-6 sm:py-4 border-t flex flex-wrap items-center justify-end gap-2.5 shrink-0 ${
              isDarkMode ? 'border-white/10 bg-[#111318]' : 'border-black/10 bg-[#f5f5dd]/60'
            }`}
          >
            <button
              type="button"
              onClick={onCancel}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-colors ${
                isDarkMode
                  ? 'border-white/20 text-white/80 hover:bg-white/10'
                  : 'border-black/20 text-stone-700 hover:bg-black/5'
              }`}
            >
              Cancel
            </button>

            {allowSkipCrop && onSkipCrop && (
              <button
                type="button"
                onClick={onSkipCrop}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-colors ${
                  isDarkMode
                    ? 'border-gold/40 text-gold hover:bg-gold/10'
                    : 'border-[#A30000]/40 text-[#A30000] hover:bg-[#A30000]/5'
                }`}
              >
                Use Original Full Image
              </button>
            )}

            <button
              type="button"
              disabled={!naturalSize.w || isApplying}
              onClick={handleConfirmCrop}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider flex items-center gap-1.5 shadow-lg transition-all ${
                !naturalSize.w || isApplying
                  ? 'opacity-50 cursor-not-allowed bg-gray-400 text-black'
                  : isDarkMode
                  ? 'bg-gold text-black hover:brightness-110 active:scale-95'
                  : 'bg-[#A30000] text-white hover:bg-[#850000] active:scale-95'
              }`}
            >
              <Check className="w-4 h-4" />
              <span>{isApplying ? 'Applying...' : confirmLabel}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
