# POD22.WBSps.ca

The **POD-22** of the Ward-Beck XTM: the long LED meter under the dials, both channels, every segment a lamp from
INFINITE SILENCE through the VU RANGE and PEAK RANGE to the DISTORTION RANGE (PK), its peak hold and decay; and its
small form, the **micro POD-22** (the AMS-81's vertical VU, the transmitters' and receivers' bars, the 5.1 pods).

## Layout

| | |
|---|---|
| `web/pod22-view.ts` | the POD-22 (`Pod22View`): built once as SVG, then lamps lit per frame |
| `web/pod22/` | its parts: scale, segment positions, colours, the SVG shell and range headers, ballistics (what is lit), the DOM binding |
| `web/pod22-micro.ts` | the micro POD-22 (`Pod22Micro`, a stereo pair or one bar; `Pod22Rack8`, eight channels or a bar in each `[data-meter-ch]` slot) |
| `web/surround-pods.ts` | the 5.1 strip (`Surround51`): three micro pairs, L R · C LFE · Ls Rs |

Mounted in [XTM.WBSps.ca](https://github.com/WardBeckSystems/XTM.WBSps.ca) as `POD22.WBSps.ca/`; fed by the XTM's
meter telemetry (no Tap code of its own: the levels come from the browser's meter engine or the Tap's `/api/mxl/rings`).

Test procedure and link check: [TEST.md](TEST.md).

Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
