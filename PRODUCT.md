# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML, CSS and vanilla JS; no build step, no dependencies. Opens from `file://` or any static host. (Plain HTML+CSS+JS was named in the original request.)

## Users

- **Presenter:** a senior web developer (working since before jQuery) who walks stakeholders through it on a shared screen.
- **Stakeholders:** non-developers who ask for "mobile-first" by reflex. They open the shared link afterwards, some of them on phones.

## Product Purpose

The demo shows what "mobile-first" has meant over time, from table layouts to container queries, so stakeholders understand that it is an authoring strategy (base styles for small screens, enhanced upward; content prioritised first) and not just "looks fine on a phone". It succeeds when a stakeholder can explain the difference between desktop-down and mobile-first after one walkthrough.

## Operating Context

- Presented live: the presenter steps through eras and drags the stage width while talking.
- Shared afterwards: each view has a deep link that records the era and width.

## Capabilities and Constraints

- Eight eras: 1998 tables, 2005 fixed-width floats, 2008 m-dot site, 2010 desktop-down responsive design (RWD), 2011 mobile-first min-width, 2017 flexbox/grid, 2020 fluid `clamp()`, 2023 container queries.
- Each era's example page is built with that period's actual technique and runs in a resizable iframe, so its real CSS reacts to width.
- Page content is wireframe placeholders and nonsense text only.

## Evidence on Hand

- Dates in the milestones and era notes must be real (verifiable history).
- There are no real client sites, screenshots or quotes; don't invent any.

## Product Principles

1. **Show the mechanism, don't describe it.** Width changes drive real CSS.
2. **Make each era honest.** Use its period technique and its real limits, without hindsight fixes.
3. **Speak to two audiences.** Each era gives a plain-language line for stakeholders and the real code for developers.
