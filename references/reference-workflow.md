# Reference workflow: from sightings to design decisions

Start with [field studies](studies/field-studies.md) for patterns already inspected and [reference-sources.json](reference-sources.json) to choose where to look next. The catalog records where discovery, original work and source can be found.

## Gather by question

- **Website:** search for the proof shape (annotated artifact, changing comparison, real documentation output) and the visitor's doubt. Look at adjacent sections and a narrow rendition. Add one cross-category reference if the brief needs a new visual device.
- **Product UI:** search by job and stressed state (queue with failed action, editable table with empty filters, onboarding interruption, mobile drill-in). Compare comparable workloads. Where possible pair a real product flow with an accessible primitive or working example; they need not be from the same author.
- **Motion:** find the original post or demo, observe it at real speed, and note trigger, timing, what changes, touch behavior and fallback. A looping promo is evidence of the recording, not the underlying implementation.
- **When blocked:** keep the lead, mark the missing access, and use another source. Do not bypass access controls or claim a visual or behavioral match based on a search snippet.

For large batches, deduplicate by canonical destination plus state or variant, preserving the discovery link. Use a contact sheet of small candidate thumbnails only when capture is permitted. Group by design question; drop inaccessible, repeated, and irrelevant shots before loading full resolution. Zoom into shortlisted originals and inspect their context, mobile rendition, or adjacent states before promoting them. Record observations without embedding third-party images in the skill. Keep private captures outside the public repository. Do not treat a gallery's ability to show an image as permission to mirror it.

## Compare enough to make a choice

For a public page, find one close reference whose visitor has a similar question and one that answers it with a different composition. Capture both openings and the following proof. For product UI, pair a working flow with a component or implementation reference if the behavior matters. A published clip may help with timing or emphasis while the working example answers how the interaction behaves.

Record the observed detail, the design choice it changes, the condition under which you would choose differently, and the check you will run. A useful note is “Opening A lets a developer copy a runnable command immediately. Opening B explains the prerequisite before showing it. Our command requires a project token, so show the prerequisite next to the preview and test the route to the token screen.” General mood or category tags are useful for finding examples; finish with a decision that can be checked.

## Handoff for recurring research (including Claude)

Export one JSON object per line. The process accepts leads from an existing task and leaves that task in charge of discovery. Use the exact deep link where possible. A post can be both discovery and destination if it is the original material:

```json
{"url":"https://ui.shadcn.com/docs/components/base/data-table","discovered_via":"https://ui.shadcn.com/blocks","track":"product","tags":["table","filter"],"question":"Where should filter scope and selection count live?"}
```

```sh
python3 scripts/reference_inbox.py claude-export.jsonl > review-inbox.jsonl
```

The script validates the handoff and combines duplicate discoveries without asserting review status. Keep the inbox outside the skill. A reviewer promotes only material that changes a design decision and adds a short note to the relevant study or reference catalog. If the task produces Markdown or a CSV, export the five fields above first. No connector, account, or crawl is required for using this skill.

## What qualifies as a study

Capture only as much as resolves the question. For each promoted item record:

1. Exact destination, discovery link, date, subject/state, and credit.
2. **Visual:** viewport or device, crop/section, what is seen, and what you measured (label estimates).
3. **Behavior:** input → action → visible result, including failures or other input modes actually observed.
4. **Source:** exact file and revision where possible, stack, license on the inspected source and separate asset rights. Record whether source is linked, inspected, or verified against the rendered behavior.
5. **Decision:** transfer one principle into the brief, name an adaptation, and describe when it would fail.

Use independent labels: discovery, retrieved, visually inspected, interacted, source inspected, and reuse approved by license for the relevant material. Use "unverified" where evidence is missing. For public notes, include links and original observations; only bundle assets you have rights to redistribute and preserve required notices.

See [paired observations](studies/reference-pairings.md) for starter examples and the [historical coverage ledger](studies/coverage.md) for prior website work.
