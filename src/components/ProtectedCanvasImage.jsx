import { useEffect, useRef, useState, forwardRef, useImperativeHandle } from 'react';

const decodedBitmapCache = new Map();

/**
 * Loads an image via fetch() -> Blob -> ImageBitmap (or immediately-revoked objectURL)
 * so the browser never exposes a direct image resource entry or <img src> URL in DevTools Sources/Elements.
 */
async function loadImageSource(targetSrc, signal) {
  if (!targetSrc) throw new Error('Missing image source');

  // If Vite inlined the asset as a data URI or it's already a blob URI, decode directly
  if (targetSrc.startsWith('data:') || targetSrc.startsWith('blob:')) {
    return await decodeViaImage(targetSrc, false);
  }

  const response = await fetch(targetSrc, {
    cache: 'force-cache',
    credentials: 'same-origin',
    signal,
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const blob = await response.blob();

  if (typeof createImageBitmap === 'function') {
    try {
      return await createImageBitmap(blob);
    } catch {
      // Fallback to objectURL decoding if createImageBitmap rejects format
    }
  }

  const objectUrl = URL.createObjectURL(blob);
  return await decodeViaImage(objectUrl, true);
}

function decodeViaImage(url, revokeAfterLoad) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (revokeAfterLoad) {
        try {
          URL.revokeObjectURL(url);
        } catch {
          // ignore
        }
      }
      resolve(img);
    };
    img.onerror = (err) => {
      if (revokeAfterLoad) {
        try {
          URL.revokeObjectURL(url);
        } catch {
          // ignore
        }
      }
      reject(err);
    };
    img.src = url;
  });
}

/**
 * ProtectedCanvasImage
 * Renders proprietary images as raw canvas pixels without exposing an <img> tag or direct source URL.
 * Prevents direct URL inspection, dragging, right-click saving, and DevTools Sources asset browsing.
 */
const ProtectedCanvasImage = forwardRef(function ProtectedCanvasImage(
  {
    src,
    fallbackSrc,
    alt = '',
    className = '',
    style = {},
    aspectRatio,
    loading,
    decoding: _decoding,
    fetchPriority: _fetchPriority,
    onLoaded,
    onError,
    ...props
  },
  forwardedRef
) {
  const internalRef = useRef(null);
  useImperativeHandle(forwardedRef, () => internalRef.current);
  const [isReady, setIsReady] = useState(false);
  const [inView, setInView] = useState(loading !== 'lazy');
  const effectiveInView = loading !== 'lazy' || inView;

  useEffect(() => {
    if (loading !== 'lazy') {
      return undefined;
    }

    const el = internalRef.current;
    if (!el) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      const id = window.setTimeout(() => setInView(true), 0);
      return () => window.clearTimeout(id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [loading, src]);

  useEffect(() => {
    if (!src || !effectiveInView) return;
    let isCurrent = true;
    const controller = new AbortController();

    const drawSource = (drawable) => {
      if (!isCurrent) return;
      const canvas = internalRef.current;
      if (!canvas) return;

      const naturalW = drawable.naturalWidth || drawable.width || 800;
      const naturalH = drawable.naturalHeight || drawable.height || 600;
      const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1;
      const isSmallScreen = typeof window !== 'undefined' && window.innerWidth < 768;
      const maxCap = isSmallScreen ? 960 : 1440;
      const measuredW = canvas.clientWidth;
      const targetMaxW =
        measuredW >= 24
          ? Math.min(naturalW, Math.max(Math.ceil(measuredW * dpr), 160))
          : Math.min(naturalW, maxCap);
      const scale = targetMaxW < naturalW ? targetMaxW / naturalW : 1;
      const width = Math.max(1, Math.round(naturalW * scale));
      const height = Math.max(1, Math.round(naturalH * scale));

      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;

      const ctx = canvas.getContext('2d', { alpha: true });
      if (ctx) {
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.clearRect(0, 0, width, height);
        ctx.drawImage(drawable, 0, 0, width, height);
        setIsReady(true);
        if (onLoaded) onLoaded();
      }
    };

    const run = async () => {
      try {
        let drawable = decodedBitmapCache.get(src);
        if (!drawable) {
          drawable = await loadImageSource(src, controller.signal);
          // Cache Image elements/bitmaps in memory (capped to avoid unbounded memory growth)
          if (decodedBitmapCache.size > 120) {
            const firstKey = decodedBitmapCache.keys().next().value;
            decodedBitmapCache.delete(firstKey);
          }
          decodedBitmapCache.set(src, drawable);
        }
        drawSource(drawable);
      } catch (err) {
        if (err?.name === 'AbortError' || !isCurrent) return;

        // Try fallbackSrc via fetch first
        if (fallbackSrc && fallbackSrc !== src) {
          try {
            const fbDrawable = await loadImageSource(fallbackSrc, controller.signal);
            drawSource(fbDrawable);
            return;
          } catch {
            // proceed to direct fallback
          }
        }

        // Last-resort fallback so no component ever breaks (e.g., cross-origin URLs without CORS)
        try {
          const directImg = await decodeViaImage(fallbackSrc || src, false);
          drawSource(directImg);
        } catch (finalErr) {
          if (isCurrent && onError) {
            onError(finalErr);
          }
        }
      }
    };

    run();

    return () => {
      isCurrent = false;
      controller.abort();
    };
  }, [src, fallbackSrc, effectiveInView, onLoaded, onError]);

  return (
    <canvas
      ref={internalRef}
      role={alt ? 'img' : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      draggable={false}
      className={`select-none pointer-events-none transition-opacity duration-150 ${className}`}
      style={{
        display: 'block',
        userSelect: 'none',
        WebkitUserSelect: 'none',
        WebkitTouchCallout: 'none',
        ...(aspectRatio ? { aspectRatio } : {}),
        ...style,
        ...(isReady ? {} : { opacity: 0 }),
      }}
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
      {...props}
    />
  );
});

export default ProtectedCanvasImage;
