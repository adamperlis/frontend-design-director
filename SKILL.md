---
name: frontend-design-director
metadata:
  version: 0.7.0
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
2. **Translate references into decisions.** When the user supplies references, use them first. Inspect the view or action they are pointing to. Record what must carry over, such as the preview-to-controls ratio or the response to a gesture, and what should come from this project's content and identity. Use [art direction](references/art-direction.md) for open briefs or visual corrections and [reference research](references/reference-workflow.md) when you need additional evidence.
3. **Choose a composition before building the full page.** Compare different layouts with the same real content when the direction is open. Name the focal element, specify the measure and alignment around it, and decide what moves or crops on narrow screens. Use [typography](references/typography-selection.md), [icons](references/iconography.md), and [layout recipes](references/composition-recipes.md) when they address a concrete choice.
4. **Build the part that should win the brief.** For a site, render the opening and first meaningful proof. For product UI, build the first useful action and its result. For a library or showcase, make the first examples prove why the collection is worth exploring. Develop this slice before filling the rest of the surface. Consult [example code](references/code-library.md), [motion](references/motion.md), or [special media](references/shader-backed-ui.md) for the parts you actually need.
5. **Review design and behavior independently.** Compare rendered desktop and narrow views with the brief and supplied references. Name the largest visible mismatch and fix its cause. A passing interaction test cannot establish visual quality, and a polished still cannot establish the interaction. Use the [review gates](references/quality-gates.md) and report what each check established.

## Keep the result specific

- Use evidence the product can actually supply. A site should show what it is selling and why it matters early; a UI should show what happened, what matters now, and what the user can do next. A device mockup or dashboard crop alone proves neither.
- Make content drive geometry. Put the important thing where it has enough space, find where density should change, and recompose for smaller screens. Use the project system before adding tokens. Avoid a decorative layer that does not improve identity, comprehension, feedback, or navigation.
- Keep UI readable and upright in marketing compositions; create depth with layering, scale, and crops. For Adam's projects, no rotation, skew, or perspective tilt on UI, including during transitions, unless he requests it for that asset. Keep to two loaded font families for his projects unless directed otherwise.
- Use [observed studies](references/studies/field-studies.md) and the [source catalog](references/reference-sources.json) when they answer a specific question. Use reference imagery as evidence and code only within the applicable license. Create original expression, copy, and assets. Keep source, visual observation, and reuse rights separate.
- Do not claim the skill beats other workflows without a matched evaluation. See the [evaluation protocol](references/audit-and-evaluation.md) and [v0.5 trial briefs](references/evaluation-briefs.md).
