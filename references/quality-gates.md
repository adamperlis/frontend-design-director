# Review gates

Use these on implemented work. For critiques, label issues found in a static capture separately from behavior you exercised. For a narrowly scoped edit, verify the affected slice.

## Visual review

- Compare the same part of the reference and output at comparable widths. Name the first thing you notice in each. Compare its scale, the amount of space left for it, and the next action you can see.
- Check the actual rendered asset, data, or interaction. If stock examples, repeated containers, or decorative framing dominate the view, rework the first meaningful slice before adding more.
- Record one observed mismatch and its cause. For example, “the preview reads like a settings page because its controls occupy half the card” calls for a different stage/control relationship. Changing the background alone would leave that problem in place.

## Website

- Compare the chosen source and your rendered opening under the same narrow width or content stress. The rhythms or evidence can inform the page; the resulting hierarchy and artwork should suit its own offer.

- Compare the opening and first proof together at desktop and narrow widths. Can a reader identify the offer and next step? Is there a visual device or piece of evidence that belongs to this brand?
- Read the page without promotional adjectives. Each section should resolve a new question. Remove generic scaffolding, repeated proof and unsupported claims.
- Follow a primary route, including any real navigation, demo or form in scope. For a sample action, verify the input, visible change, and honest limits. Mark outside integrations untested.
- Check the deciding detail at mobile size: crop, label, comparison, real proof, or action. Reorder the story if shrinking conceals it. Images, media, code and type should stay readable and stable.

## Product UI

- Inspect where a selected item, typed value, or result goes after cancel, undo, back or failure. Record the expected return state when the task spans more than one screen or mode.

- Exercise the focal task from its entry point through an observable outcome. Inspect one relevant failure, empty, permission, or recovery state. Verify related records, counts, selection or state update together where relevant.
- Use realistic content and a difficult value. Check focused controls, touch and keyboard order, status communication, cancellation and focus return. Compare at narrow and wider sizes; for a component use its likely container widths.
- Verify the user can distinguish empty from filtered, pending from successful, and disabled from restricted where those states apply. Retain work on retry where feasible.
- Check the layout at a reduced viewport or increased zoom. Walls of cards, truncated decision data and hidden navigation are reasons to revisit the composition.

## Shared

- Inspect screenshots rather than relying on a successful capture command. Record viewport and state. A static render does not verify interaction, responsive behavior, or motion.
- Check semantic labels and headings, visible focus, readable contrast, reduced motion when relevant, and a useful base experience if enhancement fails. When media is heavy or critical, measure loading and layout stability in the relevant environment.
- Fix the most consequential observed miss and capture or replay the changed state. Record the revision, what was tested, what is still unknown, and the build/typecheck result for shipped code. If tools are unavailable, call that review pending.
- Use [the matched evaluation protocol](audit-and-evaluation.md) for comparative quality claims. A worked example is evidence that a workflow is possible.
