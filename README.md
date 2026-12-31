# Day 365 — One day, three bugs.

An interactive record of three programming experiments from 31 December 2026 (UTC). Change a museum sign, read two country labels, then try to count two boxes when a scanner repeats itself.

[Open a screenshot](proof/wrong-wing.png) · [See the corrected offset](proof/east.png) · [Mobile view](proof/mobile.png)

## Try it

Open `index.html` in a modern browser. All assets are local. No install, server, login or connection is required. The language switch keeps the current state. The experiment buttons support Left, Right, Home and End. Expand **Under the hood** for the current code or event trace. **Save my results** downloads a text record. Reloading starts a fresh session.

To open a particular experiment, append `#wrong-wing`, `#missing-zero` or `#replay-lab` to the URL. Append `-zh` to the fragment to start in Chinese.

## What the experiments preserve

| Experiment | Input | What to verify |
| --- | --- | --- |
| Wrong Wing | A small foyer record with two metadata lines | Treating a UTF-16 index as a byte offset picks WEST at [54, 58). Encoding the prefix gives EAST at [59, 63). |
| Missing Zero | Two rows from a CSV round-trip notebook | Keep the literal NA and the leading zero in 072 independently. This models two observed pandas behaviors on the sample rows. |
| Replay Lab | Synthetic box scans adapted from a reconciliation test | Wait for confirmation, then count each physical box once. Try a new scan ID after suppressing exact duplicates. |

The warehouse is an invented example of a message replay problem. No real transactions or customer data are included. The examples are deliberately small and run in memory.

## Source

- `logic.js` contains the three deterministic models.
- `illustrations.js` draws inline SVG scenes using the current result.
- `viewer.js` handles controls, language, explanations and the local text download.
- `page.css` and `index.html` define the responsive layout.
- `tests.cjs` runs with `node --test tests.cjs` on Node 22 or newer. There are no package dependencies.

## Credits

I chose the last day of my coding year as the theme. Codex helped adapt the experiments, write the interface, draw the SVGs, test both languages and draft the documentation. Outfit and Fraunces are distributed under the SIL Open Font License. The two original licenses are in `type/`.

