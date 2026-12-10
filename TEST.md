# Test: POD-22

The POD-22 LED meter under the dials and its micro form (the AMS-81, transmitters' and receivers' bars, the 5.1 pods).

## Automated

From the XTM ([XTM.WBSps.ca](https://github.com/WardBeckSystems/XTM.WBSps.ca), where this repo is a submodule):

```sh
node tools/module-test.mjs POD22.WBSps.ca
```

It runs what [test/module-test.json](test/module-test.json) lists:

- links: every link in this repo's Markdown and HTML resolves, files tracked by git, `#anchors` on their headings
- browser: the XTM built and opened headless, ANALYZERS → LOUDNESS pressed: `#pod22Stage .pod-section-silence`, `#pod22Stage .pod-section-vu`, `#pod22Stage .pod-section-peak`, `#pod22Stage .pod-section-distortion`; no part spilling out of a module, no script error
- browser: the XTM built and opened headless, INPUTS → RECEIVERS pressed: `.p22m-pair`; no part spilling out of a module, no script error
- api (when the Tap answers on :8467, GET only): `/api/mxl/rings` answers 200 JSON with the listed keys

Exit 0: every part passed or was skipped. A failure says why under the summary table; the screenshot is in the scratch folder.

## By hand

Start the Audio Tap (`http://localhost:8467`) and open the XTM.

1. Play programme: both channels light from INFINITE SILENCE through the VU RANGE and PEAK RANGE; overs light the DISTORTION RANGE (PK).
2. Play a short burst: the peak hold stays, then decays.
3. Open INPUTS → RECEIVERS: the micro POD-22 bars, in pairs (1 2 · 3 4), follow each channel.

## Links

[.github/workflows/links.yml](.github/workflows/links.yml) checks every Markdown link on each push, pull request and weekly
(two at a time; a 429 counts as fine). Outside links from here: add `--external` to the command above.
