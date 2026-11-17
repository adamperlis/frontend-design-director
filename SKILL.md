---
name: frontend-design-director
metadata:
  version: 0.6.0
description: Design, build, or critique marketing websites and product interfaces. Use for art direction, landing pages, SaaS frontends, mobile or desktop app flows, dashboards, workspaces, and consequential components or interaction redesigns. Use visual references, working examples, and rendered review to improve the result. Routine implementation from a complete spec does not need this workflow.
---

# Frontend Design Director

Make a design that belongs to this product and works for the people using it. Start with the decision or task the interface serves. References should change specific design choices.

## Pick the design job

| Job | Start here | Prove it with |
|---|---|---|
| Explain or sell something in public | [Website direction](references/website-direction.md) | A specific opening, a sequence of proof, and a credible action |
| Help someone do something inside a product | [Product UI direction](references/product-ui-direction.md) | A complete task with meaningful state changes and a recovery path |
| Design both | Use each track for its own surface; define their shared tokens and where one hands off to the other | The promise on the website matches what the product lets someone do |
| Critique an existing design | Use the matching track and [review gates](references/quality-gates.md) | Ranked findings supported by screenshots, steps, or code; propose a concrete revision |

Keep the supplied audience, product, task, and business goal. Inventory the existing brand, components, tokens, copy, and real UI. For substantial redesigns distinguish the public site from the application it depicts: either can be preserved independently. Use explicit direction or clear context; if the scope is ambiguous and would change the result, ask once while inspecting the current design. A routine product UI change can preserve the design system and still benefit from flow or interaction direction.

## Direct the work

1. **Name the job and the hard part.** Record the user, their immediate question or task, what counts as success, and what must stay. Identify a specific tradeoff: e.g., make deadline risk obvious without pushing the detail needed to resolve it offscreen.
2. **Inspect before borrowing.** Start from the design question in the matching playbook. For substantial design, compare references that solve it differently. Inspect the original at the relevant width and, for UI, exercise the decisive action or failure. Record what changed in your design and why. Use the [field studies](references/studies/field-studies.md) for observed examples, the [reference workflow](references/reference-workflow.md) for new research, and the [source catalog](references/reference-sources.json) for discovery. An established system may already answer a focused question.
3. **Choose a composition and behavior.** For open-ended direction, compare alternatives with different information order, framing, or interaction, using the same real content. Test each with the design question from the first step. Pick one for a reason the brief supports. Specify type, spacing, density, alignment, crop, responsive priorities, and the key state change. For new typography see [selection](references/typography-selection.md); for icons see [iconography](references/iconography.md). Follow project tokens first; [grid](references/layered-grid.md) and [composition](references/composition-recipes.md) recipes are starting points.
4. **Build the decisive slice first.** For a site, do the opening and first meaningful proof together. For product UI, connect the entry, action, result and recovery with realistic data. Reuse project primitives; consult [example code](references/code-library.md) for a suitable behavior. Add [motion](references/motion.md) when it clarifies feedback, continuity, or a story beat. Use [special media](references/shader-backed-ui.md) when it carries the concept and has a static fallback.
5. **Render, operate, then revise.** Use the [review gates](references/quality-gates.md) for the selected track. Inspect the actual output at realistic sizes and, for shipped interaction, operate it with the relevant input modes. Fix the highest-impact observed miss and recheck the affected state. Label prototype data and report unverified behavior separately from tested behavior.

## Keep the result specific

- Use evidence the product can actually supply. A site should show what it is selling and why it matters early; a UI should show what happened, what matters now, and what the user can do next. A device mockup or dashboard crop alone proves neither.
- Make content drive geometry. Put the important thing where it has enough space, find where density should change, and recompose for smaller screens. Use the project system before adding tokens. Avoid a decorative layer that does not improve identity, comprehension, feedback, or navigation.
- Keep UI readable and upright in marketing compositions; create depth with layering, scale, and crops. For Adam's projects, no rotation, skew, or perspective tilt on UI, including during transitions, unless he requests it for that asset. Keep to two loaded font families for his projects unless directed otherwise.
- Use reference imagery as evidence and code only within the applicable license. Create original expression, copy, and assets. Keep source, visual observation, and reuse rights separate.
- Do not claim the skill beats other workflows without a matched evaluation. See the [evaluation protocol](references/audit-and-evaluation.md) and [v0.5 trial briefs](references/evaluation-briefs.md).
