"use strict";

/*
  Era data. `rules` drive the ruler:
    max    — @media (max-width: N): applies at N and below
    min    — @media (min-width: N): applies at N and above
    fixed  — a fixed page width
    sniff  — user-agent redirect threshold (shell swaps the page)
    band   — fluid interpolation range
    wrap   — content-driven wrap point, no query involved
*/
const ERAS = [
  {
    year: 1998,
    short: "Tables",
    title: "Tables and spacer GIFs",
    src: "eras/1998.html",
    noViewport: true,
    rules: [{ kind: "fixed", at: 760, label: "table 760" }],
    meant: "Nothing yet. Everyone is assumed to have an 800×600 monitor.",
    ask: "“Make it look the same in Netscape and Internet Explorer.”",
    how: "Layout lives in the HTML itself: nested tables with fixed widths, and invisible 1×1 <em>spacer GIFs</em> stretched to hold columns open. Styling means <code>&lt;font&gt;</code> tags and <code>bgcolor</code> attributes.",
    phone: "Phones of the day can’t load this at all. A modern phone lays it out at a 980px-wide desktop size, then shrinks the whole thing to fit, so the text becomes too small to read.",
    code: `<table width="760" cellpadding="0" border="0">
  <tr>
    <td width="160" bgcolor="#e9e7e1">
      <img src="spacer.gif" width="160" height="1">
      <font face="Verdana" size="2">…</font>
    </td>
    <td width="600">…</td>
  </tr>
</table>`,
    sources: [["Spacer GIF (Wikipedia)", "https://en.wikipedia.org/wiki/Spacer_GIF"]],
  },
  {
    year: 2005,
    short: "Fixed width",
    title: "Fixed width, floated columns",
    src: "eras/2005.html",
    noViewport: true,
    rules: [{ kind: "fixed", at: 960, label: "wrapper 960" }],
    meant: "Still nothing. Monitors are getting bigger, so pages get wider.",
    ask: "“Everyone has 1024×768 now. Make it 960 wide.”",
    how: "CSS moves layout out of the markup. A fixed 960px wrapper is centred on the page, a 640px content column floats left and a 300px sidebar floats right, and a “clearfix” hack stops the footer from riding up.",
    phone: "Phone browsers of the day (Opera Mini, from 2006) crush the page into one long, narrow column on a server; nobody designs for them. A modern phone instead lays it out 980px wide and shrinks it, which is what you see here.",
    code: `#wrapper { width: 960px; margin: 0 auto; }
#content { float: left;  width: 640px; }
#sidebar { float: right; width: 300px; }
.clearfix:after {
  content: "."; display: block;
  height: 0; clear: both; visibility: hidden;
}`,
    sources: [
      ["Faux Columns (A List Apart, 2004)", "https://alistapart.com/article/fauxcolumns/"],
      ["Clearfix (CSS-Tricks)", "https://css-tricks.com/snippets/css/clear-fix/"],
      ["Opera Mini worldwide release (Opera, 2006)", "https://press.opera.com/2006/01/24/surf-the-web-on-virtually-any-mobile-phoneopera-software-announces-worldwide-release-of-opera-mini"],
    ],
  },
  {
    year: 2008,
    short: "m-dot",
    title: "The separate m-dot site",
    src: "eras/2008.html",
    mobileSrc: "eras/2008-m.html",
    noViewport: true,
    rules: [
      { kind: "sniff", at: 640, label: "UA sniff ≤ 640" },
      { kind: "fixed", at: 960, label: "desktop 960" },
    ],
    meant: "A second, smaller website at m.example.com.",
    ask: "“We need an iPhone site.”",
    how: "The server reads the browser’s user-agent string and redirects phones to a separate site with its own templates and often its own content. That means two codebases to keep in sync. Drag below 640px to get redirected.",
    phone: "The m-site is fast and readable, but it’s missing things: one product, the news and the ad are simply gone. Tablets are sniffed as “not a phone” and get the desktop site, shrunk to fit.",
    code: `// on the desktop site, before anything renders
if (/iPhone|iPod|Android|BlackBerry/
      .test(navigator.userAgent)) {
  location.replace("http://m.quillobar.com/");
}`,
    sources: [
      ["Apple reinvents the phone with iPhone (Apple, 2007)", "https://www.apple.com/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone/"],
      ["The viewport meta element (MDN)", "https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Viewport_meta_element"],
    ],
  },
  {
    year: 2010,
    short: "Responsive",
    title: "Responsive, desktop-down",
    src: "eras/2010.html",
    rules: [
      { kind: "max", at: 1024, label: "max 1024" },
      { kind: "max", at: 768, label: "max 768" },
      { kind: "max", at: 480, label: "max 480" },
    ],
    meant: "Design the desktop site, then shrink it with overrides.",
    ask: "“Make the desktop site work on phones too.”",
    how: "Ethan Marcotte’s <em>Responsive Web Design</em> (A List Apart, May 2010): fluid grids in percentages, flexible images and media queries. One site for every screen. Each column’s width is its size in the desktop mockup divided by the page’s: the content here is 620 ÷ 940 ≈ 65.96%, the sidebar 300 ÷ 940. Most teams start from the finished desktop design and write <code>max-width</code> queries to undo it, piece by piece.",
    phone: "The smallest screen gets the most CSS: the desktop styles plus every override on top. Watch the red flags on the ruler light up as you narrow. Things that don’t fit get <code>display:&nbsp;none</code>, but their images still download.",
    code: `.sidebar { float: right; width: 31.914893617%; } /* 300 ÷ 940 */

@media (max-width: 768px) {
  .sidebar { float: none; width: auto; } /* undo */
}
@media (max-width: 480px) {
  .sidebar { display: none; } /* hide it on mobile */
}`,
    sources: [["Responsive Web Design, Ethan Marcotte (A List Apart, 2010)", "https://alistapart.com/article/responsive-web-design/"]],
  },
  {
    year: 2011,
    short: "Mobile-first",
    title: "Mobile-first",
    src: "eras/2011.html",
    rules: [
      { kind: "min", at: 600, label: "min 600" },
      { kind: "min", at: 900, label: "min 900" },
    ],
    meant: "Start with the smallest screen: decide what matters most, then add layout as space allows.",
    ask: "“Do it mobile-first.” Usually meaning “make sure it works on phones”, which is the smaller half of the idea.",
    how: "Luke Wroblewski’s <em>Mobile First</em> (A Book Apart, 2011) argues that designing for the small screen first forces you to prioritise: what’s left when there’s no room for everything? In CSS, the styles with no query are the phone layout, and <code>min-width</code> queries <em>add</em> columns as the screen grows. The arrows on the ruler have flipped.",
    phone: "A phone reads only the base styles; nothing has to be undone. Content order is decided for the phone: the main content comes first, the sidebar is kept rather than hidden, and the menu sits at the bottom with a jump link.",
    code: `/* base: smallest screens, no query needed */
.item { margin-bottom: 1em; }

@media (min-width: 600px) {
  .item { float: left; width: 48%; margin-right: 4%; }
}
@media (min-width: 900px) {
  .main { float: left; width: 66%; }
  .sidebar { float: right; width: 30%; }
}`,
    sources: [
      ["“Mobile First”, Luke Wroblewski (2009)", "https://www.lukew.com/ff/entry.asp?933"],
      ["Mobile First, the book (2011)", "https://www.lukew.com/resources/mobile_first.asp"],
    ],
  },
  {
    year: 2017,
    short: "Flex & grid",
    title: "Flexbox and CSS Grid",
    src: "eras/2017.html",
    rules: [
      { kind: "min", at: 700, label: "min 700" },
      { kind: "min", at: 1100, label: "min 1100" },
    ],
    meant: "Phone layout as the base, built with tools that adapt between breakpoints on their own.",
    ask: "“Can we get a hamburger menu?”",
    how: "CSS Grid ships in Chrome, Firefox and Safari in March 2017, with flexbox already settled in. A grid with <code>auto-fit</code> decides how many columns fit by itself, with no breakpoint at all. Queries are still mobile-first, but there are fewer of them.",
    phone: "Same idea as 2011, much less code. The product grid reflows at every width without a query. The menu folds behind a button.",
    code: `.items {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(14rem, 1fr)); /* no query */
}
@media (min-width: 1100px) {
  .page { grid-template-areas: "main side"; }
}`,
    sources: [["CSS Grid browser support (Can I use)", "https://caniuse.com/css-grid"]],
  },
  {
    year: 2020,
    short: "Fluid",
    title: "Fluid type and space",
    src: "eras/2020.html",
    rules: [
      { kind: "band", from: 320, to: 1280, label: "fluid 320–1280" },
      { kind: "wrap", at: 875, label: "wraps ≈875" },
    ],
    meant: "Small and large are two ends of one continuous range, not separate layouts.",
    ask: "“Why does the heading jump between sizes?”",
    how: "<code>clamp()</code>, supported in every major browser by spring 2020, lets type and spacing grow smoothly between a minimum and a maximum. Layouts wrap on their own when content runs out of room, and the nav keeps to one line that scrolls sideways. This page has no layout media queries at all.",
    phone: "There’s no “mobile version” anymore. Drag slowly and the heading grows pixel by pixel instead of snapping at breakpoints. The sidebar drops below the main content when it runs out of room, not at a fixed number.",
    code: `/* 16px at 320px → 18px at 1280px */
--step-0: clamp(1rem, 0.9583rem + 0.2083vw, 1.125rem);
--step-4: clamp(2.0736rem, 1.5796rem + 2.4699vw, 3.5556rem);

.wrap { width: min(100% - 2rem, 72rem); }
.with-sidebar .sidebar { flex-basis: 20rem; flex-grow: 1; }`,
    sources: [
      ["clamp(), min() and max() support (Can I use)", "https://caniuse.com/css-math-functions"],
      ["Utopia fluid type and space scales", "https://utopia.fyi/"],
      ["The Sidebar layout (Every Layout)", "https://every-layout.dev/layouts/sidebar/"],
    ],
  },
  {
    year: 2023,
    short: "Containers",
    title: "Container queries",
    src: "eras/2023.html",
    rules: [{ kind: "min", at: 760, label: "min 760" }],
    meant: "Every component starts small and grows with whatever space it’s given, wherever it’s placed.",
    ask: "“The card should look right wherever we put it.”",
    how: "Container queries reach every major engine by February 2023. A component responds to the width of its own box, not the screen. Mobile-first moves down from the page to each component. Here one 760px media query still puts the sidebar beside the main column, but every card is the same component: it lies stacked in the narrow sidebar and side by side in the wide main column, at the same screen width. On phones the header folds its nav and search behind a Menu button toggled by a few lines of script; 2023 browsers don’t all have <code>popover</code> yet.",
    phone: "Try 600 then 768: the screen gets wider but the cards switch back to stacked, because the sidebar arrives and their column gets narrower. At wide sizes the same card sits side by side in the main column and stacked in the sidebar.",
    code: `.card-slot { container-type: inline-size; }

/* base: stacked */
.card { display: grid; gap: 1rem; }

@container (min-width: 28rem) {
  .card { grid-template-columns: 10rem 1fr; }
}`,
    sources: [
      ["Container queries land in stable browsers (web.dev)", "https://web.dev/blog/cq-stable"],
      ["Container queries support (Can I use)", "https://caniuse.com/css-container-queries"],
    ],
  },
  {
    year: 2026,
    label: "Today",
    short: "Capabilities",
    title: "Capabilities, not screen sizes",
    src: "eras/2026.html",
    rules: [],
    meant: "Start from the smallest, least capable context, then respond to what the device can actually do: the space each component has, touch or mouse, and the user’s own settings.",
    ask: "“Mobile-first, please.” Today that should mean: works in one hand, on a slow connection, in dark mode, with large text.",
    how: "No layout rule looks at the screen width. The page, its header and each card respond to their own container. Once the page itself is 45.5rem wide, the sidebar moves beside the main column; the cards in both columns are one component, stacked or side by side by the width they are given. On a narrow header the nav and search live in a native <code>popover</code> anchored to the menu button with CSS anchor positioning; on a wide one the same markup lays out inline. Capability queries check for a touch pointer, hover, colour scheme and motion, <code>light-dark()</code> and <code>oklch()</code> carry the palette, and <code>dvh</code> units and safe-area insets handle phone browser bars and notches. The strip under the header shows what your device reports.",
    phone: "Open this link on a phone: the header stays one 44px row, the menu opens over the page, the strip reads <code>pointer: coarse</code>, and tap targets grow. Phones have carried most web traffic since 2016, so the small screen is the default case, not the special one.",
    code: `header { container: masthead / inline-size; }
.menu { position-anchor: --menu-btn;      /* a [popover] */
  position-area: bottom span-left; }
@container masthead (min-width: 56rem) {
  .menu { display: flex; position: static; } /* inline */
}
@media (pointer: coarse) { a, button { min-block-size: 44px; } }
:root { --accent: light-dark(oklch(50% .1 195), oklch(80% .09 195)); }`,
    sources: [
      ["The Popover API (MDN)", "https://developer.mozilla.org/en-US/docs/Web/API/Popover_API"],
      ["CSS anchor positioning (MDN)", "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_anchor_positioning"],
      ["The pointer media feature (MDN)", "https://developer.mozilla.org/en-US/docs/Web/CSS/@media/pointer"],
      ["env() and safe-area insets (MDN)", "https://developer.mozilla.org/en-US/docs/Web/CSS/env"],
      ["Small, large and dynamic viewport units (Can I use)", "https://caniuse.com/viewport-unit-variants"],
      [":has() support (Can I use)", "https://caniuse.com/css-has"],
    ],
  },
];

const MILESTONES = [
  { y: 1999.15, label: "i-mode", title: "Feb 1999: NTT Docomo launches i-mode, the mobile web in Japan", url: "https://en.wikipedia.org/wiki/I-mode" },
  { y: 2006.65, label: "jQuery", title: "Aug 2006: jQuery 1.0 ships", url: "https://blog.jquery.com/2006/08/26/jquery-10/" },
  { y: 2007.5, label: "iPhone", title: "Jun 2007: the iPhone ships, with the viewport meta tag", url: "https://www.apple.com/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone/" },
  { y: 2009.85, label: "“Mobile First”", title: "Nov 2009: Luke Wroblewski’s “Mobile First” blog post", url: "https://www.lukew.com/ff/entry.asp?933" },
  { y: 2013.6, label: "Bootstrap 3", title: "Aug 2013: Bootstrap 3 goes mobile-first", url: "https://blog.getbootstrap.com/2013/08/19/bootstrap-3-released/" },
  { y: 2015.3, label: "Mobilegeddon", title: "Apr 2015: Google ranks mobile-friendly pages higher in mobile search", url: "https://developers.google.com/search/blog/2015/02/finding-more-mobile-friendly-search" },
  { y: 2016.85, label: "Mobile > desktop", title: "Oct 2016: mobile and tablet web traffic passes desktop worldwide (StatCounter)", url: "https://gs.statcounter.com/press/mobile-and-tablet-internet-usage-exceeds-desktop-for-first-time-worldwide" },
  { y: 2019.5, label: "Mobile-first index", title: "Jul 2019: Google indexes new sites by their mobile version", url: "https://developers.google.com/search/blog/2019/05/mobile-first-indexing-by-default-for" },
];

const MIN_W = 320;
const MAX_W = 1600;
const PHONE_LAYOUT = 980; // the layout viewport phones used for pages without a viewport tag

const $ = (id) => document.getElementById(id);
const els = {
  area: $("area"),
  frame: $("frame"),
  view: $("view"),
  grip: $("grip"),
  ruler: $("ruler"),
  guides: $("guides"),
  canvas: $("canvas"),
  width: $("width"),
  widthbar: $("widthbar"),
  zone: $("width-zone"),
  status: $("status"),
  notes: $("notes"),
  stops: $("stops"),
  milestones: $("milestones"),
  track: $("track"),
  progress: $("progress"),
  prev: $("prev"),
  next: $("next"),
  presets: [...document.querySelectorAll(".widthbar-ticks button")],
};
const PRESET_W = els.presets.map((b) => Number(b.dataset.w));

const state = { i: 0, w: 375, s: 1 };

/* ---------- timeline ---------- */

const years = ERAS.map((e) => e.year);
// Equal spacing between era stops; years inside a segment spread evenly.
function xOf(y) {
  for (let k = 0; k < years.length - 1; k++) {
    if (y <= years[k + 1]) {
      return (k + (y - years[k]) / (years[k + 1] - years[k])) / (years.length - 1);
    }
  }
  return 1;
}

function buildTimeline() {
  for (let y = years[0] + 1; y < years[years.length - 1]; y++) {
    if (years.includes(y)) continue;
    const t = document.createElement("span");
    t.className = "yeartick";
    t.style.setProperty("--x", xOf(y));
    t.title = String(y);
    els.track.insertBefore(t, els.stops);
  }

  ERAS.forEach((era, i) => {
    const li = document.createElement("li");
    li.style.setProperty("--x", xOf(era.year));
    const b = document.createElement("button");
    b.type = "button";
    b.innerHTML = `<span class="dot"></span><span class="yr">${era.label ?? era.year}</span><span class="nm">${era.short}</span>`;
    b.addEventListener("click", () => go(i));
    li.append(b);
    els.stops.append(li);
  });

  MILESTONES.forEach((m, i) => {
    const li = document.createElement("li");
    li.style.setProperty("--x", xOf(m.y));
    li.title = m.title;
    li.innerHTML = `<a class="ml" href="${m.url}" target="_blank" rel="noopener"><b>${Math.floor(m.y)}</b>${m.label}</a><span class="stem"></span>`;
    els.milestones.append(li);
  });
}

/* ---------- ruler & guides ---------- */

const ARROW = `<svg viewBox="0 0 10 8" width="10" height="8" aria-hidden="true"><path d="M9 4H1m3-3L1 4l3 3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function ruleIsOn(r, w) {
  switch (r.kind) {
    case "max": return w <= r.at;
    case "min": return w >= r.at;
    case "sniff": return w <= r.at;
    case "fixed": return w < r.at; // highlighted when the page no longer fits
    case "wrap": return w < r.at;
    default: return false;
  }
}

// Reuse guide elements across eras so lines slide to their new positions.
const guidePool = [];
function renderGuides() {
  const era = ERAS[state.i];
  const lines = era.rules.filter((r) => r.kind !== "band");
  const band = era.rules.find((r) => r.kind === "band");

  while (guidePool.length < lines.length) {
    const d = document.createElement("div");
    d.className = "bp";
    d.innerHTML = `<span class="flag"></span>`;
    d.style.setProperty("--at", 320);
    els.guides.append(d);
    guidePool.push(d);
  }
  guidePool.forEach((d, k) => {
    const r = lines[k];
    if (!r) { d.hidden = true; return; } // gone at once: a fading flag would sit on the labels as the ruler shrinks
    d.hidden = false;
    d.style.setProperty("--at", r.at);
    d.className = `bp is-${r.kind}`;
    const showArrow = r.kind === "max" || r.kind === "min" || r.kind === "sniff";
    const flag = d.firstElementChild;
    flag.innerHTML = (showArrow ? ARROW : "") + `<span>${r.label}</span>`;
    d.dataset.at = r.at;
  });

  let b = els.guides.querySelector(".band");
  if (!b) {
    b = document.createElement("div");
    b.className = "band";
    b.innerHTML = `<span class="flag"></span>`;
    b.style.setProperty("--from", 320);
    b.style.setProperty("--to", 320);
    els.guides.prepend(b);
  }
  if (band) {
    b.hidden = false;
    b.style.setProperty("--from", band.from);
    b.style.setProperty("--to", band.to);
    b.firstElementChild.textContent = band.label;
  } else {
    b.hidden = true;
  }
  updateGuideStates();
}

function updateGuideStates() {
  const era = ERAS[state.i];
  const lines = era.rules.filter((r) => r.kind !== "band");
  const visible = els.guides.clientWidth;
  // Target positions (not the animated ones), so rows are decided once per change.
  const flags = [];
  guidePool.forEach((d, k) => {
    const r = lines[k];
    if (!r) return;
    d.classList.toggle("is-on", ruleIsOn(r, state.w));
    d.querySelector(".flag span").textContent = r.label;
    const x = r.at * state.s;
    const w = d.firstElementChild.offsetWidth;
    // min/sniff flags hang right of their line, unless that would run past the ruler's end.
    const right = r.kind === "min" || r.kind === "sniff";
    const hangsRight = right && x + w + 1 <= visible;
    d.classList.toggle("is-flip", right && !hangsRight);
    flags.push({ el: d, left: hangsRight ? x + 1 : x - w - 1, w });
  });
  const band = era.rules.find((r) => r.kind === "band");
  const bandEl = els.guides.querySelector(".band");
  if (band && bandEl) {
    const flag = bandEl.firstElementChild;
    const w = flag.offsetWidth;
    const left = Math.max(0, Math.min(band.from * state.s + 6, visible - w - 2));
    flag.style.left = `${left - band.from * state.s}px`;
    flags.push({ el: bandEl, left, w });
  }

  // Two rows; a flag drops to the second when it would touch one already placed. The ruler
  // keeps room for only the rows in use, so an era without flags has no empty band.
  const rowEnds = [-Infinity, -Infinity];
  flags.sort((a, b) => a.left - b.left).forEach((f) => {
    const row = f.left >= rowEnds[0] + 4 ? 0 : 1;
    rowEnds[row] = Math.max(rowEnds[row], f.left + f.w);
    f.el.style.setProperty("--flag-row", row);
  });
  els.canvas.style.setProperty("--flag-rows", rowEnds.filter((end) => end > -Infinity).length);
}

function renderRuler() {
  const visible = els.ruler.clientWidth;
  const step = state.s < 0.6 ? 200 : 100;
  els.ruler.classList.toggle("is-coarse", state.s < 0.6);
  els.canvas.style.setProperty("--s", state.s);
  const frag = document.createDocumentFragment();
  // The scale sits at the ruler's end, just left of 1600: "at 60%". Numbers that would run
  // into it are left out, like numbers beside a preset's stem.
  const end = MAX_W * state.s;
  let noteLeft = Infinity;
  if (state.s < 1) {
    const note = document.createElement("span");
    note.className = "scale";
    note.textContent = `at ${Math.round(state.s * 100)}%`;
    note.title = `Shown at ${Math.round(state.s * 100)}% of its real size so 1600px fits`;
    note.style.right = `${visible - end + 5}px`;
    frag.append(note);
    noteLeft = end - 5 - note.textContent.length * 6.1;
  }
  for (let px = step; px <= MAX_W && px * state.s < visible - 30; px += step) {
    // A preset's label already names its spot; a number beside its stem would collide.
    if (PRESET_W.some((p) => Math.abs(p - px) * state.s < 30)) continue;
    if (px * state.s + 3 + String(px).length * 6.1 > noteLeft - 6) continue;
    const n = document.createElement("span");
    n.className = "num";
    n.style.left = `${px * state.s}px`;
    n.textContent = px;
    frag.append(n);
  }
  els.ruler.replaceChildren(frag);
}

/* ---------- stage ---------- */

function sourceFor(era, w) {
  return era.mobileSrc && w <= 640 ? era.mobileSrc : era.src;
}

function layoutWidth(era, w) {
  const src = sourceFor(era, w);
  const hasViewportTag = !era.noViewport || src === era.mobileSrc;
  return !hasViewportTag && w < PHONE_LAYOUT ? PHONE_LAYOUT : w;
}

function statusText(era, w) {
  const lw = layoutWidth(era, w);
  const src = sourceFor(era, w);
  if (era.mobileSrc) {
    if (src === era.mobileSrc) return `<strong>Redirected to the m-dot site</strong> because the browser looks like a phone.`;
    if (lw > w) return `<strong>Desktop site, shrunk to ${Math.round((w / lw) * 100)}%.</strong> Tablets aren’t sniffed as phones.`;
    return `<strong>Desktop site.</strong> Narrow below 640px to be sniffed as a phone.`;
  }
  if (lw > w) {
    return `<strong>No viewport tag:</strong> the phone lays this out ${lw}px wide and shrinks it to ${Math.round((w / lw) * 100)}%.`;
  }
  if (!era.rules.length) {
    return `<strong>No screen-width queries at all.</strong> The page, its header and its cards measure their own containers; touch, hover, colour scheme and motion come from capability queries.`;
  }
  const fixed = era.rules.find((r) => r.kind === "fixed");
  if (fixed) {
    return `<strong>Fixed ${fixed.at}px page</strong>, centred. Narrow below 980px to see a phone shrink the whole page.`;
  }
  const max = era.rules.filter((r) => r.kind === "max");
  if (max.length) {
    const on = max.filter((r) => w <= r.at).length;
    return on
      ? `<strong>Desktop styles + ${on} of ${max.length} max-width overrides</strong> undoing them.`
      : `<strong>Desktop styles only.</strong> No overrides needed at this width.`;
  }
  const band = era.rules.find((r) => r.kind === "band");
  if (band) {
    const t = Math.max(0, Math.min(1, (w - band.from) / (band.to - band.from)));
    return `<strong>No layout breakpoints.</strong> Type and spacing are ${Math.round(t * 100)}% of the way from their smallest to largest size.`;
  }
  const min = era.rules.filter((r) => r.kind === "min");
  const on = min.filter((r) => w >= r.at).length;
  const extra = era.year === 2023 ? " Each card also checks its own container (28rem)." : "";
  return on
    ? `<strong>Base styles + ${on} of ${min.length} min-width additions.</strong>${extra}`
    : `<strong>Base styles only.</strong> This is the phone layout; nothing to undo.${extra}`;
}

// Room left of the grip in the canvas, which is wider on touch screens.
const availWidth = () =>
  els.canvas.clientWidth - parseFloat(getComputedStyle(els.canvas).paddingRight) - els.grip.offsetWidth - 2;

// One fixed scale: 0-1600 spans the room left of the grip, so the ruler is also the width input
// and a breakpoint never moves while the width changes. Never enlarged past 1:1, and never
// below MIN_SCALE: a narrower stage keeps the page legible and scrolls the ruler and frame
// sideways together instead.
const MIN_SCALE = 0.5; // 0-1600 is never drawn narrower than 800px
function measure() {
  const room = availWidth();
  state.s = Math.min(1, Math.max(MIN_SCALE, room / MAX_W));
  const scrolls = MAX_W * state.s > room + 0.5;
  els.canvas.classList.toggle("is-scrolling", scrolls);
  els.canvas.style.setProperty("--stage-w", scrolls ? `${Math.ceil(MAX_W * state.s + els.grip.offsetWidth + 2)}px` : "");
}

// A scrolling stage follows the width as it changes: far enough to keep the frame's edge and
// its grip in view and no further, so as much of the page as fits stays on screen.
function reveal(behavior) {
  if (!els.canvas.classList.contains("is-scrolling")) return;
  const view = els.canvas.clientWidth - parseFloat(getComputedStyle(els.canvas).paddingRight);
  const edge = state.w * state.s;
  const fits = Math.max(0, edge + els.grip.offsetWidth + 12 - view); // edge at the view's right side
  if (Math.abs(els.canvas.scrollLeft - fits) > 0.5) els.canvas.scrollTo({ left: fits, behavior });
}
let dragging = false; // pointer drags follow at once; presets and keys glide

// Navigate the frame with location.replace so era changes add no history entries;
// otherwise the browser's Back button walks the frame while the shell stays put.
let frameSrc = null;
function showInFrame(src) {
  if (src === frameSrc) return;
  frameSrc = src;
  try {
    els.view.contentWindow.location.replace(new URL(src, location.href).href);
  } catch {
    els.view.src = src;
  }
}

function renderStage() {
  const era = ERAS[state.i];
  measure();
  const lw = layoutWidth(era, state.w);
  const scale = state.s * (state.w / lw);
  const dw = state.w * state.s;
  const h = els.area.clientHeight;

  const src = sourceFor(era, state.w);
  showInFrame(src);
  els.view.title = `${era.year} example page${src === era.mobileSrc ? " (mobile site)" : ""}`;
  els.view.style.width = `${lw}px`;
  els.view.style.height = `${Math.ceil(h / scale)}px`;
  els.view.style.transform = scale === 1 ? "" : `scale(${scale})`;
  els.frame.style.width = `${dw}px`;
  els.grip.style.left = `${dw}px`;

  els.width.value = state.w;
  els.width.setAttribute("aria-valuetext", `${state.w} pixels`);
  els.widthbar.style.setProperty("--cur", state.w);
  els.presets.forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.w) === state.w)));
  els.status.innerHTML = statusText(era, state.w);

  renderRuler();
  updateGuideStates();
}

function linkItem(text, href) {
  const li = document.createElement("li");
  const a = document.createElement("a");
  a.href = href;
  a.target = "_blank";
  a.rel = "noopener";
  a.textContent = text;
  li.append(a);
  return li;
}

function renderNotes(animate) {
  const era = ERAS[state.i];
  const fill = () => {
    $("n-year").textContent = era.label ?? era.year;
    $("n-title").textContent = era.title;
    $("n-meant").textContent = era.meant;
    $("n-ask").innerHTML = era.ask;
    $("n-how").innerHTML = era.how;
    $("n-phone").innerHTML = era.phone;
    $("n-code").textContent = era.code;
    $("n-sources").replaceChildren(...era.sources.map(([text, href]) => linkItem(text, href)));
    const prev = state.i > 0 ? ERAS[state.i - 1].year : -Infinity;
    const around = MILESTONES.filter((m) => m.y > prev && m.y <= era.year + 1);
    $("n-around").replaceChildren(...around.map((m) => linkItem(m.title, m.url)));
    $("n-around").parentElement.classList.toggle("is-empty", !around.length);
    els.notes.scrollTop = 0;
  };
  if (!animate) return fill();
  els.notes.classList.add("is-swapping");
  setTimeout(() => {
    fill();
    els.notes.classList.remove("is-swapping");
  }, 180);
}

function renderTimeline() {
  [...els.stops.children].forEach((li, k) => {
    const b = li.firstElementChild;
    if (k === state.i) b.setAttribute("aria-current", "step");
    else b.removeAttribute("aria-current");
    li.classList.toggle("is-past", k < state.i);
  });
  els.progress.style.width = `${xOf(ERAS[state.i].year) * 100}%`;
  els.prev.disabled = state.i === 0;
  els.next.disabled = state.i === ERAS.length - 1;
  const active = els.stops.children[state.i];
  active.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
}

/* ---------- state ---------- */

// Debounced: Safari throttles rapid replaceState calls, and a drag fires many.
let hashTimer = 0;
function writeHash() {
  clearTimeout(hashTimer);
  hashTimer = setTimeout(() => history.replaceState(null, "", `#${ERAS[state.i].year}&w=${state.w}`), 200);
}

function readHash() {
  const m = location.hash.match(/^#(\d{4})(?:&w=(\d+))?/);
  if (!m) return;
  const i = ERAS.findIndex((e) => e.year === Number(m[1]));
  if (i >= 0) state.i = i;
  if (m[2]) state.w = clampW(Number(m[2]));
}

const clampW = (w) => Math.max(MIN_W, Math.min(MAX_W, Math.round(w)));

function go(i) {
  if (i < 0 || i >= ERAS.length || i === state.i) return;
  state.i = i;
  renderGuides();
  renderStage();
  renderNotes(true);
  renderTimeline();
  writeHash();
}

function setWidth(w) {
  state.w = clampW(w);
  renderStage();
  reveal(dragging ? "auto" : "smooth");
  writeHash();
}

/* ---------- input ---------- */

// Each preset is a labelled tick over its width on the ruler.
els.presets.forEach((b) => b.style.setProperty("--w", b.dataset.w));

// The keyboard and assistive tech drive the (visually hidden) range: 1px steps, Home, End.
els.width.addEventListener("input", () => setWidth(Number(els.width.value)));
els.presets.forEach((b) => b.addEventListener("click", () => setWidth(Number(b.dataset.w))));

// Pointer: press or drag along the bottom of the ruler. Within 8 screen pixels of a tick
// (16 on touch) the width lands on its preset.
els.zone.addEventListener("pointerdown", (e) => {
  e.preventDefault();
  els.zone.setPointerCapture(e.pointerId);
  dragging = true;
  els.width.focus({ preventScroll: true });
  const reach = (e.pointerType === "touch" ? 16 : 8) / state.s;
  const move = (ev) => {
    const w = (ev.clientX - els.area.getBoundingClientRect().left) / state.s;
    setWidth(PRESET_W.find((p) => Math.abs(p - w) <= reach) ?? w);
  };
  const up = () => {
    els.zone.removeEventListener("pointermove", move);
    els.zone.removeEventListener("pointerup", up);
    els.zone.removeEventListener("pointercancel", up);
    dragging = false;
  };
  move(e);
  els.zone.addEventListener("pointermove", move);
  els.zone.addEventListener("pointerup", up);
  els.zone.addEventListener("pointercancel", up);
});
els.prev.addEventListener("click", () => go(state.i - 1));
els.next.addEventListener("click", () => go(state.i + 1));

function onKey(e) {
  if (e.target instanceof HTMLInputElement || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === "ArrowRight") { go(state.i + 1); e.preventDefault(); }
  if (e.key === "ArrowLeft") { go(state.i - 1); e.preventDefault(); }
}
document.addEventListener("keydown", onKey);

// Same-origin only (http). From file:// the frame is opaque and this quietly does nothing.
els.view.addEventListener("load", () => {
  try {
    const win = els.view.contentWindow;
    win.addEventListener("keydown", onKey);
    const focus = win.document.querySelector("[data-focus]");
    const margin = focus ? parseFloat(win.getComputedStyle(focus).scrollMarginTop) || 0 : 0;
    if (focus && state.w >= 700) win.scrollTo(0, focus.getBoundingClientRect().top + win.scrollY - 12 - margin);
  } catch {}
});

// Era pages ask for a width when their "Mobile site" / "View full site" links are clicked.
addEventListener("message", (e) => {
  if (e.source === els.view.contentWindow && Number.isFinite(e.data?.w)) setWidth(e.data.w);
});

els.grip.addEventListener("pointerdown", (e) => {
  e.preventDefault();
  els.grip.setPointerCapture(e.pointerId);
  dragging = true;
  document.body.classList.add("is-dragging");
  const left = els.area.getBoundingClientRect().left;
  // The grip is the thumb's twin below the ruler: same scale, 1:1 with the pointer.
  const move = (ev) => setWidth((ev.clientX - left) / state.s);
  const up = () => {
    document.body.classList.remove("is-dragging");
    dragging = false;
    els.grip.removeEventListener("pointermove", move);
    els.grip.removeEventListener("pointerup", up);
    els.grip.removeEventListener("pointercancel", up);
  };
  els.grip.addEventListener("pointermove", move);
  els.grip.addEventListener("pointerup", up);
  els.grip.addEventListener("pointercancel", up);
});

function placeMilestones() {
  const tw = els.track.clientWidth;
  const rowEnds = [-Infinity, -Infinity, -Infinity];
  [...els.milestones.children].forEach((li, k) => {
    const w = li.firstElementChild.offsetWidth;
    const left = xOf(MILESTONES[k].y) * tw - w / 2;
    let r = rowEnds.findIndex((end) => left >= end + 6);
    if (r < 0) r = rowEnds.indexOf(Math.min(...rowEnds));
    rowEnds[r] = left + w;
    li.style.setProperty("--row", r);
  });
}

const stageObserver = new ResizeObserver(() => renderStage());
stageObserver.observe(els.area);
stageObserver.observe(els.canvas); // a scrolling stage sets the area's width, so watch the canvas too
new ResizeObserver(() => placeMilestones()).observe(els.track);
document.fonts.ready.then(placeMilestones);

/* ---------- theme ---------- */

// No stored choice: each load starts from the system setting (CSS color-scheme: light dark
// already renders it before this runs). A click pins the page to the other mode until reload;
// while unpinned, a system change is followed live. The example page in the frame keeps its own look.
const darkQuery = matchMedia("(prefers-color-scheme: dark)");
const themeButton = $("theme");
let pinnedTheme = null;

const ICON_MOON = `<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M13.5 9.6A5.6 5.6 0 0 1 6.4 2.5a5.6 5.6 0 1 0 7.1 7.1Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
const ICON_SUN = `<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><circle cx="8" cy="8" r="3" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 1.5v1.6M8 12.9v1.6M1.5 8h1.6M12.9 8h1.6M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M3.4 12.6l1.1-1.1M11.5 4.5l1.1-1.1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`;

function currentTheme() {
  return pinnedTheme ?? (darkQuery.matches ? "dark" : "light");
}

function renderTheme() {
  if (pinnedTheme) document.documentElement.dataset.theme = pinnedTheme;
  else delete document.documentElement.dataset.theme;
  const next = currentTheme() === "dark" ? "light" : "dark";
  themeButton.innerHTML = (next === "dark" ? ICON_MOON : ICON_SUN) + `<span>${next === "dark" ? "Dark" : "Light"}</span>`;
  themeButton.setAttribute("aria-label", `Switch to ${next} mode`);
}

themeButton.addEventListener("click", () => {
  pinnedTheme = currentTheme() === "dark" ? "light" : "dark";
  renderTheme();
});
darkQuery.addEventListener("change", () => {
  if (!pinnedTheme) renderTheme();
});

/* ---------- boot ---------- */

renderTheme();
readHash();
buildTimeline();
renderGuides();
renderStage();
reveal("auto");
renderNotes(false);
renderTimeline();
requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.remove("is-booting")));

window.addEventListener("hashchange", () => {
  const before = state.i;
  readHash();
  if (state.i !== before) {
    renderGuides();
    renderNotes(true);
    renderTimeline();
  }
  renderStage();
});
