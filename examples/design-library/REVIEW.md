# Switchyard

[Switchyard](index.html) is the primary worked example for Frontend Design Director. Browse a UI pattern, try it where it appears, and come away with its standalone source. Run the examples server to open the library.

## What the references changed

| Reference | What I inspected | Decision in Switchyard |
|---|---|---|
| [Bencho](https://bencho.dev/) | The live gallery on desktop. Cards put the interactive preview on the index and filters describe the input, such as press or drag. The preview and edit destinations are separate. | Let visitors operate a demo in its card. Keep input filtering and access to source separate from the demo controls. Use an original type system, palette, examples and page layout. |
| [Details free vault](https://www.details.so/vault/category/free) | The desktop category bar, two-column resource grid, and the Number Flow code drawer. Categories name a purpose or page element. The drawer explains use and dependencies beside the example code. | Sort the small library by use first, with input as an independent filter. Give each source dialog a use case and an explicit dependency note. Make section motion part of the collection. |

The demos are original, self-contained HTML files. The library displays the same source it exports. Each demo runs in its own sandbox so an interaction cannot mutate the other cards or the library. Command actions record a selection in the fixture, and the release and archive demos update local state in the current preview.

## Evidence

- [Desktop library](previews/desktop.jpg) at 1440 × 1000
- [Phone library](previews/mobile.jpg) at 390 × 844
- [Source dialog](previews/source.jpg) at 1440 × 1000

Run `node tests/design-library.mjs` from `examples` with a preview at port 4185, or set `DESIGN_BASE_URL`. The browser check exercises all eight demos, crossed purpose/input filters, search recovery, source download and local replay, keyboard focus, phone layout, and reduced motion. The earlier Proof Desk files remain available for existing direct links.
