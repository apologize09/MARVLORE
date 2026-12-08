// Site breakpoint tokens — keep CSS @media literals in sync with these values.
// Phone / compact are max-width; desktop is min-width of the next integer.
export const PHONE_MAX = 760;
export const COMPACT_MAX = 520;
export const DESKTOP_MIN = PHONE_MAX + 1;

export const PHONE_MQ = `(max-width: ${PHONE_MAX}px)`;
export const COMPACT_MQ = `(max-width: ${COMPACT_MAX}px)`;
export const DESKTOP_MQ = `(min-width: ${DESKTOP_MIN}px)`;
export const FINE_POINTER_MQ = '(hover: hover) and (pointer: fine)';
export const COARSE_POINTER_MQ = '(pointer: coarse)';

export function isPhoneWidth(width) {
  return Number(width) <= PHONE_MAX;
}

export function isCompactWidth(width) {
  return Number(width) <= COMPACT_MAX;
}

export function matchPhone(media = globalThis.matchMedia) {
  return typeof media === 'function' && media(PHONE_MQ).matches;
}

export function matchCompact(media = globalThis.matchMedia) {
  return typeof media === 'function' && media(COMPACT_MQ).matches;
}

export function matchDesktop(media = globalThis.matchMedia) {
  return typeof media === 'function' && media(DESKTOP_MQ).matches;
}

export function matchFinePointer(media = globalThis.matchMedia) {
  return typeof media === 'function' && media(FINE_POINTER_MQ).matches;
}

export function phoneMediaQuery(media = globalThis.matchMedia) {
  return typeof media === 'function' ? media(PHONE_MQ) : { matches: false, addEventListener() {}, removeEventListener() {} };
}
