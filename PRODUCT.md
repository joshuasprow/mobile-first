# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML, CSS and vanilla JS. There is no build step and no dependencies. It opens from `file://` or any static host and is deployed to GitHub Pages from `main` (public repo `joshuasprow/mobile-first`). Plain HTML+CSS+JS was named in the original request.

## Users

- **Presenter:** a senior web developer (working since before jQuery) who walks stakeholders through it on a shared screen.
- **Stakeholders:** non-developers who ask for "mobile-first" by reflex. They open the shared link afterwards, some of them on phones.
- **Developers:** other developers use the same link as a teaching reference: the real CSS of each era, its notes and its sources.

## Product Purpose

The demo shows what "mobile-first" has meant from 1998 to today. The goal is for stakeholders to understand it as an authoring strategy (base styles for small screens, enhanced upward, content prioritised first) and not just "looks fine on a phone". It succeeds when a stakeholder can explain the difference between desktop-down and mobile-first after one walkthrough, and when a developer can lift the key lines of any era.

## Positioning

The demo pairs two things with equal weight:

- **The mechanism:** every era runs its period's real CSS in a frame you resize, so breakpoints, overrides and container queries react live instead of being shown as screenshots.
- **The argument:** mobile-first means authoring order plus content priority, made visible by the ruler's breakpoint arrows flipping from desktop-down (2010) to mobile-first (2011).

## Operating Context

- **Presented live:** the presenter steps through eras with the timeline or the arrow keys and drags the stage width while talking.
- **Shared afterwards:** each view has a deep link (`#<year>&w=<width>`) that records the era and the width. People open it on desktops, phones and tablets, by mouse or touch.

## Capabilities and Constraints

- **Nine eras:** 1998 tables, 2005 fixed-width floats, 2008 m-dot site, 2010 desktop-down responsive design, 2011 mobile-first, 2017 flexbox/grid, 2020 fluid `clamp()`, 2023 container queries, and Today (capability queries).
- **Period technique:** each era's example page is built with its period's actual layout technique and dressed in its period's typical look (palette, type, components). Every look is made only with what that period could do. Images and ads are period stand-ins (a browser's missing-image look up to 2008, developers' placeholders from 2010), all drawn new except the 2011 kittens, hotlinked from placecats.com as developers hotlinked placekitten. The pages carry no annotations: the notes panel explains the technique. A hidden 1996 parody page ("Plorp Jam") opens from the 1998 hit counter.
- **Example content:** the same fictional shop, "Quillobar", with nonsense copy in every era.
- **The page around the examples** (stage, ruler, notes, timeline) is a wireframe-style instrument. It follows the system light or dark setting on load and has a toggle that lasts until reload. The example pages keep their own looks.
- **Notes and sources:** each era's notes give what stakeholders ask for, how it's built, what happens on a phone, the key lines of code, and linked sources. Timeline milestones link to their sources.

## Brand Commitments

- **No identity:** no author or company name appears on the page.
- **Voice:** copy is in present tense, including the historical present in the era notes ("CSS Grid ships in March 2017"). Past tense is kept only where it has a specific reason.

## Evidence on Hand

- **Cited history:** every date in the milestones and era notes is real and links to its source. Period styling follows archived sites and period stylesheets, listed in `README.md`.
- **No real material:** there are no real client sites, screenshots, quotes or testimonials; don't invent any.

## Product Principles

1. **Show the mechanism, don't describe it.** Width changes drive real CSS.
2. **Make each era honest.** Use its period technique and its real limits, without hindsight fixes. Contrast is the one exception: period colours that fail WCAG AA get a darker or lighter shade of themselves.
3. **Speak to every audience.** Each era gives a plain-language line for stakeholders and the real code and sources for developers.

## Accessibility & Inclusion

- Body text meets WCAG AA contrast in both light and dark modes, and on every era's example page.
- Every control works by touch on phones and tablets (tested on iOS and Android) and by keyboard.
