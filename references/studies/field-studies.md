# Field studies: websites, working UI, and design shared on X

Reviewed 2026-11-17 in Chrome. Website captures used 1440 × 1000 and 390 × 844 unless specified. Browser states and repositories were checked independently. A deployment was matched to a repository only at the level described. The links point to the creators' work. Keep collected screenshots for local analysis.

## Public websites

### Astro — give technical visitors a way to start

[Live homepage](https://astro.build/) · [homepage source at eab4f11](https://github.com/withastro/astro.build/blob/eab4f118ff855763870ce9b3eb3184fc0c0c89c0/src/pages/index.astro) · [hero component](https://github.com/withastro/astro.build/blob/eab4f118ff855763870ce9b3eb3184fc0c0c89c0/src/pages/_components/landing-page/Hero.astro)

The proposition, documentation action and copyable install command fit before the logo strip. On the phone the text reflows, both actions remain together, and the logo strip wraps rather than carrying the main claim. The next scroll segment moves from recognizability to an explanation of the framework and a performance comparison. Clicking the copy control showed “Copied.” The inspected hero provides the same install command in its code block. The inspected homepage composes the intro, islands, and features separately. No site-source license was established; a license for the Astro framework does not establish rights for this site.

**Use it when** an unambiguous quick start is genuinely possible. Give an engineer one real command or one self-contained request, a documented next step, and a useful manual fallback. If setup has prerequisites or a cost, show them where the command appears. The hero command proves the first step exists; verify the underlying claims separately.

### Decimals — show how a service changes the process

[Live site](https://www.decimals.co/) · [discovery via Noiced](https://noiced.com/)

The first viewport places a direct hiring proposition and two actions above recognizable names. The next section replaces abstract capabilities with alternating text and identifiable portraits. Portfolio review and a curated shortlist are separate stages; the latter includes named customer commentary. At phone width the opening actions become wide stacked controls and the editorial proof begins below them. Public source and asset rights were unverified.

**Use it when** a service depends on judgment that readers cannot see. Use named roles, specific handoffs, and the work they can actually show. Pair each proof with a different question. On the phone keep the subject and their corresponding explanation together. A face can lend specificity; evidence still requires a verified relationship and a relevant detail.

### Soft Labor — use the publication itself as evidence

[Live publication](https://www.softlabor.biz/) · [discovery and credit at Hover States](https://www.hoverstat.es/)

A large masthead, dated lead story, excerpt, and archive grid make the offer legible as a publication. Phone changes the horizontal navigation into a centered vertical stack and leads with a single reading column. The fuzz on masthead, nav and article text is visible even with reduced motion requested. It gives the project a distinct voice and makes reading text more demanding. The lead article link opened its article with keyboard Enter. Source and rights were unverified.

**Use it when** a body of work can establish a point of view. Put a real entry and its metadata above disconnected brand claims. Consider applying the expressive effect only to display lettering, keeping links and reading text crisp and testing keyboard, touch, and reduced motion independently.

### XK Studio — use the work as navigation

[Live studio](https://xk.studio/) · [discovery via Hover States](https://www.hoverstat.es/)

The opening uses a large reel and a low thumbnail rail, with much less framing than a portfolio of cards. The phone preserves the current work as a large visual and compresses the rail and nav near the bottom. The dark reel frame in the desktop capture and brighter mobile frame show how much apparent contrast can vary as the visual changes. Capture motion separately; two different stills cannot establish why the frame changed. A desktop project hover timed out in this run. Source and asset rights were unverified.

**Use it when** moving work earns the attention and users can still reach a named project instantly. Budget the rail around readable names, an identifiable selected state, and tap and keyboard operation. Check the navigation against light and dark footage. Supply a meaningful first frame and a list or route that works if media fails.

## Working interface studies

### Excalidraw — mode, selection, and undo are different states

[Live editor](https://excalidraw.com/) · [finalize action](https://github.com/excalidraw/excalidraw/blob/680f58ccfdaa1ae5b7f606ad4568f6df46acacb5/packages/excalidraw/actions/actionFinalize.tsx) · [history actions](https://github.com/excalidraw/excalidraw/blob/680f58ccfdaa1ae5b7f606ad4568f6df46acacb5/packages/excalidraw/actions/actionHistory.tsx) · [MIT](https://github.com/excalidraw/excalidraw/blob/680f58ccfdaa1ae5b7f606ad4568f6df46acacb5/LICENSE)

In a clean desktop browser session, the Rectangle button took the pressed state. Dragging created a shape, returned the toolbar to Selection, selected the object and revealed its style controls. Undo became enabled. Undo removed the object and disabled the action again. The inspected source has explicit active tool, selection and history update branches. The deployed commit was unverified.

**Transfer:** model active tool, selected item and undo history independently. Make one-off tools return to a stable mode after completion. Explicitly keep a mode active when repeated application is the dominant task. Test before selection, after the first action, and after undo.

### GitHub Issues — keep scope visible when search returns zero

[Live Ruff Issues list](https://github.com/astral-sh/ruff/issues)

Submitted a query with the open-issues predicates and an unmatched term. The page kept the query in place, displayed **0 results**, showed a specific empty message under the controls, and retained its filters. The list's implementation source was unverified. Use the [shadcn worked table](reference-pairings.md) as a separate implementation companion.

**Transfer:** preserve the user's query, scope, and return path. Give filtered-zero a cause-specific message. For a query with visible syntax, let the user revise one term without clearing unrelated predicates. Differentiate a successful query with no matches from a service failure.

### React Aria ComboBox — distinguish typed, highlighted, and committed values

[Live example](https://react-aria.adobe.com/ComboBox) · [keyboard and focus](https://github.com/adobe/react-spectrum/blob/360e35170568dfc99a2baaa78e6b7bdd36458d91/packages/react-aria/src/combobox/useComboBox.ts) · [state and commit](https://github.com/adobe/react-spectrum/blob/360e35170568dfc99a2baaa78e6b7bdd36458d91/packages/react-stately/src/combobox/useComboBoxState.ts) · [Apache-2.0](https://github.com/adobe/react-spectrum/blob/360e35170568dfc99a2baaa78e6b7bdd36458d91/LICENSE)

In the public component demo, typing `ca` narrowed the options to Cat. Arrow Down highlighted an option while focus stayed on the input. Escape closed the popover and reverted the uncommitted text in this example. A second attempt using Arrow Down and Enter committed Cat and closed the popover. The source distinguishes popup focus, commit, and revert, including branches for custom values. The deployed commit was unverified.

**Transfer:** for a suggestion field, model provisional text, active option and committed value. Use an established primitive. A search box that accepts arbitrary text may need different Escape and blur behavior from a picker restricted to valid options.

### OpenStreetMap — product results can change a primary spatial view

[Live map](https://www.openstreetmap.org/) · [search handlers](https://github.com/openstreetmap/openstreetmap-website/blob/caf36d59093d6fa5e59cc52cb22e1d7b681f461d/app/assets/javascripts/index_modules/search.js) · [repository and license](https://github.com/openstreetmap/openstreetmap-website)

A desktop search for Bilbao showed results in the side pane beside the map. Choosing the city result opened its entity detail and kept the map visible. The inspected search module wires results to a marker layer and view changes and has a route state handler. The deployed commit was unverified. Repository license listed as GPL-2.0; maps and underlying data have their own terms.

**Transfer:** put results next to the canvas when selecting them needs the primary spatial context. Keep query and detail recoverable. On compact screens, compare drill-in with a sheet and pick the one that preserves the necessary map area and return state.

## Visuals shared on X

### Turbo — tax set-aside dashboard

[Gallery entry](https://designgallery.fourangled.com/design/fintech-saas-tax-set-aside-dashboard-j2548) · [original X post](https://x.com/turbodesignco/status/2115818477810311236)

The gallery rendered four full-size media items. The first screenshot shows the amount to set aside, deadline, progress and shortfall above individual obligations, with contribution controls lower down. This can support a hierarchy decision. It supplies no evidence about what moving the slider changes, linked-account permissions, or failure recovery. The external X page could not be retrieved. Source and asset rights were unverified.

**Transfer:** put the obligation and deadline next to the shortfall, and put configurable contribution controls closer to their expected effect. Verify preview, save, and failure in a working flow before using this as a behavioral reference.

### Kevser — Altura FAQ and footer clip

[Gallery entry](https://designgallery.fourangled.com/design/altura-ai-copilot-faq-and-footer-website-section-ztkzq) · [original X post](https://x.com/kevserctk/status/2117201650943168981)

The gallery loaded a three-second clip of a compact FAQ above a wider footer; blue light and a dot field join the sections. The clip supplies a visual transition idea. The X page returned an access error. Live accordion behavior, focus order, and source were unverified.

**Transfer:** a shared visual treatment can join two small sections when their jobs are clear. Keep links and help copy legible over the background. Use a working disclosure reference to decide interaction behavior.

## How much this supports

The strongest recurring finding is a design decision that can be checked in the relevant state. The Decimals service site and Astro developer site deliberately prioritize different kinds of evidence. Both can work. The Turbo concept crop suggests hierarchy; GitHub Issues and React Aria demonstrate what happens after an input. Movement and visual identity work similarly: the XK and Soft Labor studies suggest distinctive approaches while exposing contrast or legibility checks those approaches need.

This sample covers six website destinations at capture time; four are developed above. Penpot and Twofold were screened but were not promoted to full studies, because a cookie overlay and partially loaded opening, respectively, limited the first pass. It covers four working desktop interactions and two social concepts. The actual output of Adam's Claude research task has not been confirmed, and these observations are not a benchmark of design quality.

## Design library references

The [Switchyard review](../../examples/design-library/REVIEW.md) records two additional desktop studies. Bencho informed running the interaction directly in a catalog card and identifying its input. Details' free vault informed the separate purpose filter and putting implementation context next to the code.
