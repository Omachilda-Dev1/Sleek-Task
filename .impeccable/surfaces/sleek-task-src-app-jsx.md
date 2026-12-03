---
version: 1
slug: "sleek-task-src-app-jsx"
primary_target: "sleek-task/src/App.jsx"
related_targets: ["sleek-task/src/components"]
---

## Scope

The Sleek Task app shell and all four views (Board, My tasks, Starred, Reports), plus the task drawer. Visitor mode: Operate.

Audience and job: portfolio reviewers clicking through a working Kanban tool. Every visible control works; demo data is synthetic and dated relative to today.

## Direction contract

THESIS: Every task is a numbered drawing and every saved change is a revision. The app refuses the grey-board, indigo-accent SaaS default (and the old pink-blush look). Kanban stays the familiar shell, and the world enters only through type, palette, density and the title block.

OWN-WORLD: Light theme is a whiteprint: cool sheet ground #F3F6FA, white cards, ink #0B1A33, blue linework #C6D3E6, drafting blue #1F5FBF, and a Prussian-blue rail #12305C. Dark theme is a blueprint: Prussian ground with white linework. A checker's redline (#D7263D) is used only for overdue and destructive actions. Type is Archivo (wdth axis for headings), with Geist Mono only for figures, IDs and dates. Use hairline rules and 3–4px radii.

STORY: The reviewer instantly reads a Kanban board, notices each card carries a ruled title block (DWG no., REV, priority ramp, DUE, owner), opens a task, and finds a real revision table. My tasks, Starred and Reports are all live.

FIRST VIEWPORT: Left rail (232px, Prussian blue, faint 16px drafting grid) with the brand, nav counts and completion. Top bar: board title, search, Priority and Assignee filters, theme toggle, settings menu, and a primary "New task" at the right. Under it sits the board's own title block strip, a ruled row of PROJECT / TOTAL / OPEN / DUE 7D / OVERDUE / DONE %. Then 288px columns, each with a 2px accent rule under its header, and cards with title-block footers.

FORM: Drawing Office, grounded candidate 6 of 7; seed:3e3c3ac02e5fd358. Signature move: the ruled title block on cards, the board strip and the drawer's revision table. Raises: isolated destructive actions (console), tabular mono figures (datamatics), priority as a fixed 1–3 bar ramp (atlas), a shared column baseline (folio), and one snap-paged column per viewport on phones (feed). Motion: the drawer slides in on exponential ease-out; a dropped card settles; nothing else animates.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

None.
