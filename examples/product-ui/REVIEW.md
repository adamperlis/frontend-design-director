# Proof Desk: one product, two design jobs

Proof Desk is a fictional print review product. Open [the public page](website.html) and [the workspace](index.html) through the example server. Both use the same type, rules and violet proof artwork. The site uses scale and an annotated artifact to explain the offer; the application uses a queue with visible counts and a larger working proof with checks attached.

## Decisions

- **Website:** a large mockup of the queue would show software, but hide the source of risk. The sleeve edition mark is large enough to read, and the native comparison shows the wrong and corrected values. The artwork becomes the recognizable visual device without copying any reference. The phone opening puts the proposition and action above the proof; the art is recomposed to fit rather than visually shrunk as a desktop screenshot.
- **Workspace:** a card grid would obscure which item is selected and put artwork far from the checks. The desktop puts the open proof on a dark inspection board beside the queue. The queue defaults to Needs review and shows counts for each filter. Thumbnails and revision labels identify the proofs, and the blocked status is visible before opening one. The preview caption exposes both edition numbers in text. A missing permission blocks approval even after both checks.
- **Revision after review:** spaced the phone headline correctly and reduced display tracking, added plain-text edition evidence, and made the sample fall back to a visible explanation instead of presenting inert controls when initialization fails.
- [Reference notes](../../references/studies/reference-pairings.md) explain the visual and behavior principles behind the two designs. The sample uses original artwork and no third-party UI or demo code. Onest uses its [included license](../public/licenses/onest-OFL.txt).

## Apply the field studies

GitHub Issues keeps query scope and result count visible after an empty search. Excalidraw treats selection and undo as independent. Approving moves the proof to Approved and updates the filter counts. On mobile it returns directly to the queue, where the confirmation and Undo appear above the list. Undo keeps the filter and completed checks, restores the row when it belongs in the current list, and returns focus to that row. [Field studies](../../references/studies/field-studies.md)

## Evidence

| View | Capture |
|---|---|
| Website opening and first proof, 1440 × 1000 | [Desktop](previews/website-1440.jpg) |
| Website opening, 390 × 844 | [Phone](previews/website-390.jpg) |
| Website expanded revision comparison, 1440 × 1000 | [Comparison](previews/website-comparison.jpg) |
| Workspace queue and preview, 1440 × 1000 | [Desktop](previews/workspace-1440.jpg) |
| Initial phone queue, 390 × 844 | [Phone queue](previews/workspace-390.jpg) |
| Queue after approval, 390 × 844 | [Approval and Undo](previews/workspace-approved-390.jpg) |
| Workspace proof with missing permission, 390 × 844 | [Blocked phone proof](previews/workspace-blocked-390.jpg) |
| Filtered workspace restored by undo, 390 × 844 | [Restored phone queue](previews/workspace-restored-390.jpg) |

`bun run build` passed. The [browser check](../tests/proof-desk.mjs) ran against the production preview in Chrome: keyboard comparison, link into the workspace, keyboard approval and undo with focus and filter counts, approval shown in the Approved filter, a recoverable empty filter, phone approval returning directly to the queue, tap into a restricted record, stay blocked after checking both boxes, and return to the selected row. It checked for overflow at widths from 320 to 1440 px across the site and workspace, plus the site comparison and workspace fallback with scripts disabled. Visual review used Chrome captures; there was no screen reader or real-device test.

This sample has two fixtures and local in-memory state, no server, persistence, history-based detail routes, permission service, or print submission. The return control restores focus to the selected proof in the queue. Further production work would test long queues and actual permission and network failures.
