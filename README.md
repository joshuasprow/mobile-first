# What “mobile-first” means, 1998 to today

**Live: https://joshuasprow.github.io/mobile-first/**

An interactive walk through nine eras of building websites for small screens. It is meant for people who ask for “mobile-first” without having had to build it. Each era loads an example page made with that period's real technique: tables, fixed widths, a separate m-dot site, desktop-down responsive design, mobile-first, flexbox and grid, fluid `clamp()`, container queries, and today's capability queries. Every example is the same fictional shop with the same nonsense copy, so only the technique and the period look change.

## Presenting it

- **Drag the red handle**, or drag along the bottom of the ruler, to resize the example; the labelled marks on the ruler jump to common screen sizes. The ruler always runs 0 to 1600, so a breakpoint stays put while you resize; on a small screen it keeps the page legible and scrolls sideways instead of shrinking further. Its real CSS reacts, and the ruler marks each breakpoint. A flag fills in while its rule applies, and the arrows show the direction of the rule: left for desktop-down `max-width`, right for mobile-first `min-width`.
- **Press ← →**, or click the timeline, to step through the eras.
- **Share a view:** the address records the era and the width, e.g. [`#2011&w=375`](https://joshuasprow.github.io/mobile-first/#2011&w=375).
- **Timeline milestones** link to their sources, and each era's notes end with a list of sources.
- **Light or dark:** the page follows the system setting when it loads. The button at the top right switches until the next reload. The example page keeps its own period look either way.
- **One more page:** 1998 has a secret. Click the kind of thing people clicked for no reason back then.

## Period styling

Each example page is dressed like a typical site of its year, using only what that year's browsers support. Everything around the frame stays grey wireframe.

| Era | Look | Period technique |
|---|---|---|
| 1998 | eToys/CDnow-style shop: lavender nav column, navy band, yellow promo box, hit counter | HTML attributes (`bgcolor`, `<font>`, `<body link vlink>`), GIF logo |
| 2005 | Flickr/Basecamp: sky-blue fade, sliding-doors tabs, “beta” badge, orange call-to-action box | Gradients, gloss and rounded corners as background images |
| 2008 | Desktop: glossy navy header, green gloss button, carousel. m-dot: iPhone (iUI) pinstripes, toolbar, grouped lists | Image strips; `-webkit-` corners and text shadow on the m-dot |
| 2010 | Georgia on grainy grey, letterpress headings, burgundy “awesome” button | Prefixed CSS3 corners and shadows, gloss as PNG |
| 2011 | Bootstrap 1.4: dark gradient top bar, grey hero well | Prefixed CSS gradients |
| 2017 | Bootstrap 4 / Material: dark navbar, hero overlay, ghost button, cards | Flat colour, card shadows |
| 2020 | Tailwind 2: light indigo, pill nav, soft shadows | System font stack |
| 2023 | Linear-style dark: gradient headline, frosted sticky header | `background-clip: text`, `backdrop-filter` |
| Today | Warm editorial, light and dark, teal accent; one-row header with the menu in a popover | `light-dark()`, `oklch()`, popover with anchor positioning, `@starting-style`, header container query, scroll-driven header shadow |

Images and ads are period stand-ins too. Up to 2008 a picture shows how that year's browser drew an image that hadn't loaded: Netscape 4's bevelled box, IE's red X, Safari's blue question mark on the m-dot site. From 2010 it shows what developers used while building: placehold.it size boxes, real grey kittens in 2011 (hotlinked from [placecats.com](https://placecats.com/), the successor to placekitten, the way developers hotlinked placekitten then), blurred colour placeholders (blur-up, BlurHash, ThumbHash), and today a pale tile with styled alt text. Ads move from a 1998 animated-banner look through text ad units and a missing-plug-in box to reserved slots marked "Advertisement" or "Sponsored". Apart from the 2011 cat photos, every glyph, banner and brand is drawn new for this demo.

The palettes and type come from period stylesheets and captures, among them [eToys (1998)](https://web.archive.org/web/19981205id_/http://www.etoys.com/), [CDnow (1998)](https://web.archive.org/web/19981203id_/http://www.cdnow.com/), [Flickr's CSS (2005)](https://web.archive.org/web/20051001020842id_/http://flickr.com/css/home.css), [Sliding Doors (A List Apart)](https://alistapart.com/article/slidingdoors/), [iUI](https://raw.githubusercontent.com/iui/iUI/master/web-app/iui/iui.css), [Marcotte's responsive example site](https://alistapart.github.io/code-samples/responsive-web-design/ex/ex-site-FINAL.html), [Bootstrap 1.4](https://web.archive.org/web/20111122041217id_/http://twitter.github.com/bootstrap/1.4.0/bootstrap.css), [Bootstrap 4.0's variables](https://raw.githubusercontent.com/twbs/bootstrap/v4.0.0/scss/_variables.scss), [Tailwind 2's colours](https://raw.githubusercontent.com/tailwindlabs/tailwindcss/v2.0.0/colors.js), [Linear (2023)](https://web.archive.org/web/20230610230521/https://linear.app/) and [web.dev on Baseline colour themes](https://web.dev/articles/baseline-in-action-color-theme). Where a period colour failed WCAG AA contrast, the page uses a darker or lighter shade of it.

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

- Fonts, all self-hosted under the [SIL Open Font License](https://openfontlicense.org/):
  - The page around the examples: [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque) (Mathieu Triay), [Atkinson Hyperlegible Next](https://fonts.google.com/specimen/Atkinson+Hyperlegible+Next) (Braille Institute) and [Martian Mono](https://fonts.google.com/specimen/Martian+Mono) (Evil Martians).
  - The period examples: [Lato](https://fonts.google.com/specimen/Lato) (Łukasz Dziedzic) for 2010, [Open Sans](https://fonts.google.com/specimen/Open+Sans) (Steve Matteson) for 2011, [Montserrat](https://fonts.google.com/specimen/Montserrat) (Julieta Ulanovsky) for 2017 and [Inter](https://fonts.google.com/specimen/Inter) (Rasmus Andersson) for 2023. The other eras use the system fonts of their day (Verdana, Lucida Grande, Georgia, Helvetica and the system UI stack).
- The ideas belong to the people credited in each era's sources, especially Ethan Marcotte ([Responsive Web Design](https://alistapart.com/article/responsive-web-design/)) and Luke Wroblewski ([Mobile First](https://www.lukew.com/ff/entry.asp?933)).
