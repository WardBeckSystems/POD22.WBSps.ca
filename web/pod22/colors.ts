/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/** POD-22 colour map for lit LED segments and the centre scale numerals. */

export const LED_OFF_FILL = '#111317';

/**
 * MXL theme: the greens turn blue and the yellow ±1 VU purple; amber, orange and red stay (user, 2026-12-10: "maybe
 * the pod 22 green should be blue", "yello vu turns purple", "orange and red remain"). The range headers' lines
 * follow in css/themes/mxl.css.
 */
const MXL: Record<string, string> = { '#22c55e': '#3b82f6', '#10b981': '#38bdf8', '#facc15': '#a855f7' };
/** 'mxl' or '' : which colour set segColor / scaleNumColor give now (the views rebuild when it changes) */
export const colorTheme = (): string =>
  typeof document !== 'undefined' && document.body?.classList.contains('theme-mxl') ? 'mxl' : '';
const themed = (c: string): string => (colorTheme() && MXL[c]) || c;

export function segColor(p: number, maxP: number): string {
  return themed(segBase(p, maxP));
}

function segBase(p: number, maxP: number): string {
  if (p === maxP) return '#dc2626';                  // PK Overload deep smoked red
  if (p >= 40) return '#ef4444';                     // DISTORTION RANGE (+15 to +22)
  if (p === 25) return '#ef4444';                    // 0 VU alignment RED
  if (p === 24 || p === 26) return '#facc15';        // -1 and +1 YELLOW
  if (p < 0) return '#10b981';                       // INFINITE SILENCE (-100 to -45)
  if (p <= 18) return '#22c55e';                     // Broadcast smoked green (-45 to -7)
  if (p <= 23) return '#f59e0b';                     // Smoked amber caution (-6 to -2)
  if (p <= 33) return '#f97316';                     // Smoked warning orange (+2 to +8)
  return '#ef4444';                                  // Deep peak red (+9 to +14)
}

export function scaleNumColor(p: number, maxP: number): string {
  return themed(scaleNumBase(p, maxP));
}

function scaleNumBase(p: number, maxP: number): string {
  const isPk = p === maxP;
  if (p === 25 || isPk) return '#ef4444'; // 0 and PK red
  if (p === 24 || p === 26) return '#facc15'; // -1 and +1 yellow
  if (p >= 40) return '#ef4444'; // Distortion range red
  if (p > 26) return '#f97316'; // +2 to +14 orange
  if (p >= 19) return '#f59e0b'; // -6 to -2 amber
  if (p < 0) return '#10b981'; // Infinite silence emerald green
  return '#94a3b8';
}
