# Proof Desk: one product, two design jobs

Proof Desk is a fictional print review product. Open [the public page](website.html) and [the workspace](index.html) through the example server. Both use the same type, rules and violet proof artwork. The site uses scale and an annotated artifact to explain the offer; the application uses a compact queue and a larger working proof with checks attached.

## Decisions

- **Website:** a large mockup of the queue would show software, but hide the source of risk. The sleeve edition mark is large enough to read, and the native comparison shows the wrong and corrected values. The artwork becomes the recognizable visual device without copying any reference. The phone opening puts the proposition and action above the proof; the art is recomposed to fit rather than visually shrunk as a desktop screenshot.
- **Workspace:** a card grid would obscure which item is selected and put artwork far from the checks. The desktop puts the open proof and checks next to a compact queue; phone goes from queue to detail with a visible return control. The preview caption exposes both edition numbers in text. A missing permission blocks approval even after both checks. Approving updates the row and announces the outcome; undo keeps the checks.
- **Revision after review:** spaced the phone headline correctly and reduced display tracking, added plain-text edition evidence, and made the sample fall back to a visible explanation instead of presenting inert controls when initialization fails.
- [Reference notes](../../references/studies/reference-pairings.md) explain the visual and behavior principles behind the two designs. The sample uses original artwork and no third-party UI or demo code. Onest uses its [included license](../public/licenses/onest-OFL.txt).

## Apply the field studies

GitHub Issues keeps query scope and result count visible after an empty search. Excalidraw treats selection and undo as independent. Here, approving a proof in “Needs review” drops it from that list. Undo after returning to the mobile queue restores it under the existing filter, updates the count, and focuses the restored row. [Field studies](../../references/studies/field-studies.md)

## Evidence

| View | Capture |
|---|---|
| Website opening and first proof, 1440 × 1000 | [Desktop](previews/website-1440.jpg) |
| Website opening, 390 × 844 | [Phone](previews/website-390.jpg) |
| Website expanded revision comparison, 1440 × 1000 | [Comparison](previews/website-comparison.jpg) |
| Workspace queue and preview, 1440 × 1000 | [Desktop](previews/workspace-1440.jpg) |
| Workspace proof with missing permission, 390 × 844 | [Blocked phone proof](previews/workspace-blocked-390.jpg) |
| Filtered workspace restored by undo, 390 × 844 | [Restored phone queue](previews/workspace-restored-390.jpg) |

`bun run build` passed. The [browser check](../tests/proof-desk.mjs) ran against the production preview in Chrome: keyboard comparison, link into the workspace, approve and undo with focus and status, filter to empty then recover, approval followed by undo from the filtered mobile queue, tap into a restricted record, stay blocked after checking both boxes, and return to the selected row. It checked no page overflow at 320–1440 px for the public page and 320 px for the mobile proof, plus the site comparison and workspace fallback with scripts disabled. Visual review used Chrome captures; there was no screen reader or real-device test.

This sample has two fixtures and local in-memory state, no server, persistence, history-based detail routes, permission service, or print submission. The return control restores focus to the selected proof in the queue. Further production work would test long queues and actual permission and network failures.
