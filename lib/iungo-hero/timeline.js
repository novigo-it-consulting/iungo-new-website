export const MODULES = Object.freeze(['organizer', 'collect', 'hyper_personalization', 'engagement', 'concierge']);
export const FRACTIONS = Object.freeze([0, .20, .40, .60, .80, 1]);
export const clamp01 = v => Math.min(1, Math.max(0, v));
export const ease = v => { const t = clamp01(v); return t * t * (3 - 2 * t); };
export function sampleCycle(seconds, duration = 10) {
  if (!Number.isFinite(seconds) || !Number.isFinite(duration) || duration <= 0) throw new TypeError('Finite time and positive duration required');
  const time = ((seconds % duration) + duration) % duration;
  let index = 0;
  while (index < MODULES.length - 1 && time >= FRACTIONS[index + 1] * duration) index++;
  const start = FRACTIONS[index] * duration, end = FRACTIONS[index + 1] * duration;
  const transition = Math.min(.3, duration * .028);
  const crossfade = ease((time - (end - transition)) / transition);
  return { time, index, next: (index + 1) % MODULES.length, progress: (time - start) / (end - start), crossfade, duration };
}

// Stop after the brief arrival flash has fully lit the red target, before its crossfade.
export const targetStopTime = duration => duration * (FRACTIONS[3] + (FRACTIONS[4] - FRACTIONS[3]) * .74);
export function advancePlayback(seconds, delta, duration = 10) {
  const stop = targetStopTime(duration);
  if (seconds < stop && seconds + delta >= stop) return { seconds: stop, waitingForClick: true };
  return { seconds: (seconds + delta) % duration, waitingForClick: false };
}
