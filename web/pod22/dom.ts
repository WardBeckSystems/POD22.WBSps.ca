/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * POD-22 direct DOM layer: element cache binding and changed-segment-only
 * attribute mutation (zero teardown per frame).
 */

import type { LitMap } from './ballistics';
import { LED_OFF_FILL } from './colors';

export type SegCache<T> = [Record<number, T>, Record<number, T>];

export interface Pod22DomCache {
  ledEls: SegCache<SVGElement | null>;
  glowEls: SegCache<SVGElement | null>;
  lastLit: SegCache<boolean | null>;
}

/* ---------------- Fast Direct DOM Binding ---------------- */
export function bindPod22Dom(container: HTMLElement, cache: Pod22DomCache, minP: number, maxP: number): void {
  cache.ledEls = [{}, {}];
  cache.glowEls = [{}, {}];
  cache.lastLit = [{}, {}];
  // one walk of this meter's own segments, not a querySelector('#id') each: every POD-22 on the page carries the same
  // ids, so each '#id' lookup walked the whole document (XTM#70, a trace 2026-12-11: 23.7 s in querySelector, a 10 s
  // task binding the transmitters' micro POD-22s)
  const byId = new Map<string, SVGElement>();
  container.querySelectorAll<SVGElement>('[id^="pod_led_"], [id^="pod_core_"]').forEach((el) => { if (!byId.has(el.id)) byId.set(el.id, el); });
  for (let row = 0; row < 2; row++) {
    for (let p = minP; p <= maxP; p++) {
      const rowLed = cache.ledEls[row];
      const rowGlow = cache.glowEls[row];
      const rowLast = cache.lastLit[row];
      if (rowLed && rowGlow && rowLast) {
        rowLed[p] = byId.get(`pod_led_${row}_${p}`) ?? null;
        rowGlow[p] = byId.get(`pod_core_${row}_${p}`) ?? null;
        rowLast[p] = null;
      }
    }
  }
}

/** Direct DOM property mutation only on changed segments (Zero teardown). */
export function applyLit(
  cache: Pod22DomCache,
  lit: LitMap,
  minP: number,
  maxP: number,
  colorOf: (p: number) => string
): void {
  for (let row = 0; row < 2; row++) {
    const rowLit = lit[row];
    const rowLast = cache.lastLit[row];
    const rowLed = cache.ledEls[row];
    const rowGlow = cache.glowEls[row];
    if (!rowLit || !rowLast || !rowLed || !rowGlow) continue;

    for (let p = minP; p <= maxP; p++) {
      const isLit = rowLit[p] ?? false;
      if (rowLast[p] !== isLit) {
        rowLast[p] = isLit;
        const led = rowLed[p];
        const core = rowGlow[p];
        if (!led) continue;

        if (isLit) {
          led.setAttribute('fill', colorOf(p));
          led.setAttribute('opacity', '0.88');
          led.setAttribute('filter', 'url(#smokyglow)');
          if (core) core.setAttribute('opacity', '0.24');
        } else {
          led.setAttribute('fill', LED_OFF_FILL);
          led.setAttribute('opacity', '0.15');
          led.removeAttribute('filter');
          if (core) core.setAttribute('opacity', '0');
        }
      }
    }
  }
}
