# What “mobile-first” meant, 1998 to today

**Live: https://joshuasprow.github.io/mobile-first/**

An interactive walk through nine eras of building websites for small screens. It is meant for people who ask for “mobile-first” without having had to build it. Each era loads an example page made with that period's real technique: tables, fixed widths, a separate m-dot site, desktop-down responsive design, mobile-first, flexbox and grid, fluid `clamp()`, container queries, and today's capability queries. Every example is the same wireframe site, so only the technique changes.

## Presenting it

- **Drag the red handle** (or use the slider or the width presets) to resize the example. Its real CSS reacts, and the ruler marks each breakpoint. A flag fills in while its rule applies, and the arrows show the direction of the rule: left for desktop-down `max-width`, right for mobile-first `min-width`.
- **Press ← →**, or click the timeline, to step through the eras.
- **Share a view:** the address records the era and the width, e.g. [`#2011&w=375`](https://joshuasprow.github.io/mobile-first/#2011&w=375).
- **Timeline milestones** link to their sources, and each era's notes end with a list of sources.

## Running it locally

There is no build step and there are no dependencies:

```sh
python3 -m http.server 8000
# then open http://localhost:8000/
```

Opening `index.html` straight from disk works too. The browser walls the example off from the page, so two extras are lost: the arrow keys stop working after you click inside the example, and the 2020 and 2023 examples don't scroll to their cards on load.

## Layout

| Path | What |
|---|---|
| `index.html`, `shell.css`, `shell.js` | The page itself: stage, ruler, notes and timeline. The era notes, sources and milestones are the data at the top of `shell.js`. |
| `eras/<year>.html` | One example page per era, each laid out with its period's technique |
| `eras/wire.css` | Shared wireframe look (colour and placeholders only, no layout) |
| `assets/fonts/` | Self-hosted fonts |

## Credits

- Fonts, all under the [SIL Open Font License](https://openfontlicense.org/): [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque), [Atkinson Hyperlegible Next](https://fonts.google.com/specimen/Atkinson+Hyperlegible+Next) (Braille Institute) and [Martian Mono](https://fonts.google.com/specimen/Martian+Mono) (Evil Martians).
- The ideas belong to the people credited in each era's sources, especially Ethan Marcotte ([Responsive Web Design](https://alistapart.com/article/responsive-web-design/)) and Luke Wroblewski ([Mobile First](https://www.lukew.com/ff/entry.asp?933)).
