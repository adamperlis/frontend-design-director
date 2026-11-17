# Switchyard

[Switchyard](index.html) is the primary worked example for Frontend Design Director. Browse a UI pattern, try it where it appears, and come away with its standalone source. Run the examples server to open the library.

## What the references changed

| Reference | What I inspected | Decision in Switchyard |
|---|---|---|
| [Bencho](https://bencho.dev/) | The live gallery on desktop. Cards put the interactive preview on the index and filters describe the input, such as press or drag. The preview and edit destinations are separate. | Let visitors operate a demo in its card. Keep input filtering and access to source separate from the demo controls. Use an original type system, palette, examples and page layout. |
| [Details free vault](https://www.details.so/vault/category/free) | The desktop category bar, two-column resource grid, and the Number Flow code drawer. Categories name a purpose or page element. The drawer explains use and dependencies beside the example code. | Sort the small library by use first, with input as an independent filter. Give each source dialog a use case and an explicit dependency note. Make section motion part of the collection. |

The demos are original, self-contained HTML files. The library displays the same source it exports. Each demo runs in its own sandbox so an interaction cannot mutate the other cards or the library. Command actions record a selection in the fixture, and the release and archive demos update local state in the current preview.

## Regression check for the skill

The first pass used the references for features. It led with a large title over a standard chart and switch. The featured controls worked, but the opening did not establish a compelling reason to explore a library of interactions. Adam rejected the result.

For the same brief, the revised skill compares two openings with the same work: a brand-led hero with the examples further down, and a compact introduction with the live work at reading size. The second fit the primary task. Rendered with the same two demos, its first stage begins at 402 px on a 1440 × 1000 screen versus 572 px in the taller composition. On a 390 × 844 phone layout the same comparison was 364 px versus 464 px. Details helped establish a stage-led two-column layout; Bencho made trying the work in place the relevant test. The new first row pairs a field that responds to a pointer and slider with a material comparison where dragging reveals a second treatment of the same form. Both still provide keyboard and touch controls. The artwork, geometry and code are original.

Use the screenshots to judge the visual change and the browser check to judge behavior. This is a same-author regression case, not a blinded test of the skill.

## Evidence

- [Previous desktop opening](previews/before-desktop.jpg) at 1440 × 1000
- [Taller alternative with the same demos](previews/alternate-desktop.jpg)
- [Revised desktop library](previews/desktop.jpg) at 1440 × 1000
- [Phone library](previews/mobile.jpg) at 390 × 844
- [Source dialog](previews/source.jpg) at 1440 × 1000

Run `node tests/design-library.mjs` from `examples` with a preview at port 4185, or set `DESIGN_BASE_URL`. The browser check exercises all eight demos, crossed purpose/input filters, search recovery, source download and local replay, keyboard focus, phone layout, and reduced motion.
