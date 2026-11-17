# Product UI direction

## Route by the work

| Pattern | Composition to consider | State or failure to inspect |
|---|---|---|
| Triage, queue, inbox, CRM | Preserve overview and selection; give the selected record enough room | Filtering hides selection; an item moves after action; action fails |
| Editor, canvas, composer | Artifact first; put tools near the affected context | Unsaved changes, undo, clashing shortcuts, destructive exit |
| Monitoring, analytics | Lead with the decision and time window; link summary to rows or evidence | Stale or partial data, no results, comparison scope, accessible data equivalent |
| Setup, settings, forms | Group by decision or dependency; show impact near the action | Invalid entry, pending save, interrupted setup, irreversible changes |
| Search and discovery | Keep query, scope, and results clear; allow re-entry | No matches versus failure, focus return, changed filters, keyboard selection |
| Mobile utility | Keep the frequent task within reach; choose between drill-in and a transient sheet | Back stack, safe area, keyboard, interruption, touch and screen-reader order |
| Isolated component | Place it in realistic parent surfaces; follow existing semantics and tokens | Focus, labels, content extremes, cancellation, narrow container |

For a dashboard ask what someone can decide after seeing each summary. For a workspace ask what must stay persistent as context changes. Choose arrangements accordingly: list/detail when comparing across items matters, single focus when the artifact or decision needs unbroken space, or drill-in when maintenance of context can be handled by back navigation. Avoid turning a working interface into a collection of promotional cards.

## Decide what stays during a transition

Use the interaction that drives the layout to decide what has to remain on screen, what changes, where focus moves, and what the user can undo or reopen.

| Task under pressure | Try | Replay |
|---|---|---|
| Pick an item from a long or filtered list | Keep the query and scope visible. Give empty results a recovery action that preserves the rest of the search. | Enter an unmatched term, revise just that term, and confirm the original scope. [GitHub Issues study](studies/field-studies.md#github-issues--keep-scope-visible-when-search-returns-zero) |
| Create or edit on a canvas | Keep the artifact dominant. Separate active tool, selected object and change history. Reveal object controls after selection. | Select a tool, apply once, inspect which mode remains, then undo. [Excalidraw study and code](studies/field-studies.md#excalidraw--mode-selection-and-undo-are-different-states) |
| Choose a valid value from suggestions | Distinguish typed text, highlighted option and committed value. Use a primitive with tested keyboard behavior. | Type, arrow to a match, cancel, retry and commit. [React Aria study and code](studies/field-studies.md#react-aria-combobox--distinguish-typed-highlighted-and-committed-values) |
| Open a result tied to a map or visual workspace | Keep the canvas present while opening details when spatial comparison matters. Consider drill-in if a pane would hide the work. | Open a result and return to the same query, scroll position and selection. [OpenStreetMap study and code](studies/field-studies.md#openstreetmap--product-results-can-change-a-primary-spatial-view) |
| Set an amount tied to an obligation | Put deadline, amount and shortfall together. Place adjustments close to the next expected effect. | Preview a change, confirm or cancel it, and present a failed save. [Tax set-aside visual study](studies/field-studies.md#turbo--tax-set-aside-dashboard) supplies hierarchy only. |

## Model the usable slice

Write a concrete scenario with believable data: **arrive → recognize priority → inspect → act → see result → recover**. Use one stressed case that affects the chosen interaction. For each decisive transition, record what changes, where focus goes, how status is announced, what survives back/reload, and how to retry or undo. Use a small state matrix when behavior is consequential:

| Trigger | Visible state | Integrity question |
|---|---|---|
| Entry / loading | Keep stable shell and required context | Can the user tell loading from empty? |
| Empty workspace / filtered zero | Explain what is empty; offer a next move appropriate to the cause | Does clearing a filter preserve other intent? |
| Pending / success | Put feedback by the action; update related rows, counts, and detail | Is repeat submission prevented? Is undo promised only while available? |
| Failure / stale data | Explain the impact and offer recovery; keep input and selection | Does the user know whether anything changed? |
| Restricted or destructive | Explain access or consequence and how to proceed | Can the user cancel without losing context? |

Only include applicable states. Label prototype fixtures and boundaries. Avoid a demo that implies persistence or permissions it does not implement.

## Set density and responsive behavior

Start with representative record lengths, at least one difficult record, and enough rows to see scan rhythm. Align comparable values; use whitespace and row separators according to how much information users compare. Give state text a readable label; color can reinforce it. Let typography and placement carry primary/secondary hierarchy before using containers.

For compact screens decide what stays visible, what moves into detail, what wraps, and what can scroll with an understandable boundary. Preserve task state across a drill-in. For desktop, keep secondary actions discoverable without creating a toolbar of peer buttons. Reuse existing slots and primitives. If a new token or component is needed, state what gap it fills.

Keyboard use, touch, focus return, errors, overflow, and zoom are parts of the layout. Use semantic primitives; a data table can remain a table and a popover of form fields should not pretend to be a command menu. For screens with frequent actions test the full task without a mouse and read the event/status changes, not just the initial screenshot.

## Worked example

[Proof Desk](../examples/product-ui/index.html) is a fictional review queue. On wide screens the queue and checklist stay visible together. At narrow widths reviewers drill in and return to the same position. A row asks a real question: can this proof ship? The checklist yields a visible state change, and undo restores the pending decision without dropping the work. See [the review record](../examples/product-ui/REVIEW.md) for the decisions and checked behavior.
