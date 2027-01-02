const STORAGE_KEY = 'astrofied_kundali_otp_limits_v1';

export const HOURS_24_MS = 24 * 60 * 60 * 1000;
export const DAYS_7_MS = 7 * 24 * 60 * 60 * 1000;

// Periodic stage quotas: Stage 0 = 3 -> 24h -> Stage 1 = 2 -> 24h -> Stage 2 = 1 -> 7d -> reset to Stage 0
const STAGE_LIMITS = [3, 2, 1];

export const LIMIT_24H_MESSAGE = 'OTP generation limit exceeded. Please try again after 24 hours.';
export const LIMIT_7D_MESSAGE = 'OTP generation limit far exceeded. Please try again after 7 days.';

const memoryFallbackStore = new Map();

export function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

function readAllRecords(storage) {
  if (storage) {
    try {
      const raw = storage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      // Fall back to in-memory store if storage access fails
    }
  }
  return Object.fromEntries(memoryFallbackStore.entries());
}

function writeAllRecords(records, storage) {
  if (storage) {
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(records));
      return;
    } catch {
      // Ignore storage quota errors
    }
  }
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
      return;
    } catch {
      // Fall back to in-memory store
    }
  }
  memoryFallbackStore.clear();
  for (const [k, v] of Object.entries(records)) {
    memoryFallbackStore.set(k, v);
  }
}

/**
 * Normalizes a stored record against `nowMs`, advancing stages once cooldown expires:
 * - Stage 0 exhausted (3 OTPs) -> waits 24h -> transitions to Stage 1 (max 2 OTPs)
 * - Stage 1 exhausted (2 OTPs) -> waits 24h -> transitions to Stage 2 (max 1 OTP)
 * - Stage 2 exhausted (1 OTP) -> waits 7d -> resets periodically back to Stage 0
 */
function resolveCurrentState(record, nowMs) {
  if (!record || typeof record !== 'object') {
    return { stage: 0, count: 0, blockedUntil: null, blockType: null };
  }

  let stage = Number.isInteger(record.stage) && record.stage >= 0 && record.stage < STAGE_LIMITS.length
    ? record.stage
    : 0;
  let count = Number.isInteger(record.count) && record.count >= 0 ? record.count : 0;
  let blockedUntil = typeof record.blockedUntil === 'number' && Number.isFinite(record.blockedUntil)
    ? record.blockedUntil
    : null;
  let blockType = record.blockType === '24h' || record.blockType === '7d' ? record.blockType : null;

  if (blockedUntil !== null && nowMs >= blockedUntil) {
    // Cooldown completed: advance cyclically 0 -> 1 -> 2 -> 0
    stage = (stage + 1) % STAGE_LIMITS.length;
    count = 0;
    blockedUntil = null;
    blockType = null;
  }

  return { stage, count, blockedUntil, blockType };
}

/**
 * Checks whether an email address is currently allowed to generate a Kundali OTP.
 */
export function checkOtpEligibility(email, nowMs = Date.now(), storage = null) {
  const key = normalizeEmail(email);
  if (!key) {
    return { allowed: false, message: 'Please enter a valid email address.', stage: 0, remaining: 0 };
  }

  const all = readAllRecords(storage);
  const state = resolveCurrentState(all[key], nowMs);
  const maxForStage = STAGE_LIMITS[state.stage];

  // Persist any stage transition after an expired cooldown
  if (all[key] && (all[key].stage !== state.stage || all[key].blockedUntil !== state.blockedUntil)) {
    all[key] = state;
    writeAllRecords(all, storage);
  }

  if (state.blockedUntil !== null && nowMs < state.blockedUntil) {
    const message = state.blockType === '7d' ? LIMIT_7D_MESSAGE : LIMIT_24H_MESSAGE;
    return {
      allowed: false,
      message,
      blockType: state.blockType,
      blockedUntil: state.blockedUntil,
      stage: state.stage,
      remaining: 0,
    };
  }

  if (state.count >= maxForStage) {
    const isSevenDayStage = state.stage === 2;
    return {
      allowed: false,
      message: isSevenDayStage ? LIMIT_7D_MESSAGE : LIMIT_24H_MESSAGE,
      blockType: isSevenDayStage ? '7d' : '24h',
      blockedUntil: state.blockedUntil,
      stage: state.stage,
      remaining: 0,
    };
  }

  return {
    allowed: true,
    message: '',
    stage: state.stage,
    remaining: maxForStage - state.count,
  };
}

/**
 * Records a successful OTP generation for an email address and arms the next
 * cooldown window (24h after stage 0/1 exhaustion, 7d after stage 2 exhaustion).
 */
export function recordOtpGeneration(email, nowMs = Date.now(), storage = null) {
  const key = normalizeEmail(email);
  if (!key) return null;

  const all = readAllRecords(storage);
  const state = resolveCurrentState(all[key], nowMs);
  const maxForStage = STAGE_LIMITS[state.stage];

  const nextCount = Math.min(state.count + 1, maxForStage);
  let nextBlockedUntil = null;
  let nextBlockType = null;

  if (nextCount >= maxForStage) {
    if (state.stage === 2) {
      nextBlockType = '7d';
      nextBlockedUntil = nowMs + DAYS_7_MS;
    } else {
      nextBlockType = '24h';
      nextBlockedUntil = nowMs + HOURS_24_MS;
    }
  }

  const nextState = {
    stage: state.stage,
    count: nextCount,
    blockedUntil: nextBlockedUntil,
    blockType: nextBlockType,
  };

  all[key] = nextState;
  writeAllRecords(all, storage);
  return nextState;
}
