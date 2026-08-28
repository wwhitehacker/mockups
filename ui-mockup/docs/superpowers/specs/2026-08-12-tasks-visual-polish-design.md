# Tasks (Kanban) — Visual Polish Design

**Status:** Approved
**Date:** 2026-08-12

## Context

The Tasks (Kanban) module (spec: `2026-08-11-tasks-kanban-design.md`, plan: `2026-08-11-tasks-kanban.md`) is fully implemented and passed its final whole-branch review. This is a follow-up round of purely visual/UX polish based on direct user feedback after trying the feature:

1. The board only used a constrained content width, so not all columns were visible without horizontal scrolling.
2. The feature felt too "Jira-heavy" — the user wants something more inviting to actually use, prioritizing clearer at-a-glance visual signals over new fields/flow changes.
3. Columns (To Do, In Progress, etc.) should be more visually distinct from each other than the current small color chip in the header.
4. The project-list cards on `tasks.html` should look more professional.

No data-model changes are needed — every value used below (`color`, `priority`, `dueDate`, `comments.length`, `assigneeId`, per-column task counts) already exists on `WL_TASK_PROJECTS`/`WL_TASKS` (Task 1 of the original plan). This round touches only `styles.css`, `task-board.html`, and `tasks.html`.

## 1. Full-width board layout

`task-board.html`'s `<main class="page">` inherits the app-wide `.page { max-width: 1360px; }` rule. Changing that rule globally would affect every other page. Instead:

- Add a `page-wide` class alongside `page` on `task-board.html`'s `<main>` only: `<main class="page page-wide">`.
- New CSS rule: `.page-wide { max-width: none; }`.
- No other page is affected.

## 2. Full-column pastel coloring

Currently only the column header shows a small `.chip.<color>` badge; the column body itself is a flat neutral `var(--surface-2)`.

- Add color-variant classes on the outer `.wl-kanban-col` element (which already receives `col.color` server-side in `wlRenderKanbanBoard()` for the header chip — the same value is added as a class on the column wrapper too): `.wl-kanban-col.slate`, `.blue`, `.amber`, `.primary`, `.green`, `.rose`.
- Each sets `background: var(--<color>-50)` — the same dark-mode-aware pastel tokens already used by `.chip.<color>` elsewhere in the app, so no new color values are introduced and dark mode is automatically correct.
- Cards inside keep their existing `background: var(--surface)` (opaque, not transparent) so title/meta text contrast is unaffected by the column tint.
- `.wl-kanban-col-body.drop-target` currently overrides `background` to `var(--primary-50)` for the drag-over state — on a colored column this would be a same-family, low-contrast change (e.g. a blue column dragging over shows barely-different blue). Replace it with `box-shadow: inset 0 0 0 2px var(--primary);` (an inset ring) so the drop-target state stays visible regardless of the column's own tint.

## 3. Task-card visual signals

Existing signals: a 3px left border colored by priority (`priority-low/medium/high/urgent`), and due-date text turning `var(--rose)` when overdue. These stay; the following are added to `wlKanbanCardHtml()`'s output and matching CSS, with no new fields or i18n keys (icons are inline SVG/emoji-free using the same icon-sprite convention as the rest of the app, or a simple Unicode glyph where a full icon would be disproportionate):

- **Priority glyph**: for `high`/`urgent` priority only (low/medium stay quiet — the point is to surface what needs attention, not decorate everything equally), a small filled circle rendered via a CSS `::before` pseudo-element on the card title, colored to match the priority's existing border color (`var(--amber)` for high, `var(--rose)` for urgent) — no new icon asset or sprite entry needed.
- **Overdue emphasis**: the due-date `<span>` gets a light rose background chip (`background: var(--rose-50)`) in addition to the existing rose text color, when overdue — matching the "chip" visual language already used throughout the app instead of introducing a new pattern.
- **Comment-count badge**: when `task.comments.length > 0`, a small `💬 N` badge appears in the card's meta row (same row as the due date), using the existing `.muted`/small-text convention.

## 4. Project-card redesign (`tasks.html`)

- **Accent border + lift**: each `.wl-task-project-card` gets a `border-left: 3px solid <color>` where `<color>` is deterministically derived from the project id: sum the char codes of `project.id`, `% 6`, index into the fixed array `['slate','blue','amber','primary','green','rose']` (the same palette already used for column colors), then use that name's existing `var(--<color>)` token as the border color. Same project id always yields the same color across renders/reloads; no new field is added to the data model. Also strengthen the existing hover-lift (`translateY(-1px)`) with a slightly larger shadow on hover.
- **Assignee avatar stack**: below the progress bar, render up to 5 small overlapping avatars (`wlAvatar(emp, 22)` with negative margin for overlap) for the distinct `assigneeId`s found across the project's tasks (deduplicated, unassigned tasks excluded). If more than 5, a `+N` circle caps the stack. If zero (no tasks or none assigned), this row is omitted entirely.
- **Per-column mini chips**: a row of small `<span class="chip <color>">` elements, one per column, each showing `<column name> · <count>`, computed inline in `renderTaskProjects()` from `wlTasksForProject(p.id)` grouped by `columnId` — no change to `wlTaskProjectProgress()`, which stays as the single done/total/pct source used by the progress bar.

## Testing

Same constraints as the original plan: no test runner, no external libraries. Verification is:
- `node --check` / inline-script syntax checks on every touched file (mechanical, same pattern as the original 12 tasks).
- A static check that the deterministic project-color hash is stable (same project id → same color across repeated calls) and only uses the existing 6-color palette.
- Manual browser walkthrough (deferred from the original plan, still pending) — this round's changes should be included in that same eventual walkthrough: verify column tints in both light and dark mode, verify the avatar stack/mini-chips render correctly for a project with 0, 1, and >5 assignees, verify full-width layout on a narrow viewport doesn't break (columns should still scroll horizontally, just with more visible before scrolling starts).

## Out of scope (deliberately)

- No changes to the task detail modal's fields or flow (the user opted out of simplifying it this round).
- No animation/micro-interaction work (the user opted out of this round).
- No new data fields (`project.color`, notification badges, etc.) — everything above is either an existing field or a value derived deterministically/computed from existing data.
