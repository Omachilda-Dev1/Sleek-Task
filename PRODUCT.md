# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary audience: recruiters, hiring managers and prospective clients reviewing the author's frontend work. They open the deployed app cold, spend a few minutes clicking through it, and judge craft, interaction quality and code quality. The app must also hold up as a believable working tool for one person planning real work.

## Product Purpose

Sleek Task is a client-side Kanban board: columns, draggable task cards, a task detail drawer, search and filters, and board-level stats. It exists as a portfolio showcase. Success means a reviewer comes away convinced the author can ship a polished, production-grade product UI, and every visible control actually works.

## Positioning

A single-person Kanban board with no backend, accounts or setup: open the URL and the board is there with seeded work, saved in the browser.

## Operating Context

- Opened from a portfolio link or README on desktop and on mobile.
- No login; state lives in localStorage and survives reloads. A reset restores the demo board.
- Deployed on Vercel as a Vite static build.

## Capabilities and Constraints

- Stack: React 19, Vite, @hello-pangea/dnd, plain CSS with custom properties (no Tailwind, no UI kit). Keep it.
- Features to preserve: five default columns; add, rename, recolour and delete columns (delete blocked while a column has tasks); add, edit, duplicate and delete tasks; drag within and between columns; task fields (title, description, priority high/medium/low, due date with overdue detection, assignee initials, tags); search over title, description and tags with non-matches dimmed; priority and assignee filters; light and dark themes following OS preference with a manual toggle; toasts; `N` quick-add and `Escape` to close.
- Dropped in the rebuild: the old cards showed comment and attachment counts, but the app has no comments or attachments, so the numbers were fake. They were removed under principle 1 (everything visible works).
- Agreed for the rebuild: the sidebar's My Tasks, Starred and Reports views become real working views, and the drawer's activity feed records real board events instead of hard-coded entries.

## Brand Commitments

- Name: Sleek Task. Keep it.
- The current visual look (hot-pink #E8185A accent, blush background, DM Sans) is not binding and may be replaced.

## Evidence on Hand

- Demo board: 20 seeded software-team tasks in `sleek-task/src/constants/demo.js`. This is synthetic demo content, not real customers or usage.
- No testimonials, users, metrics or press exist. Do not invent any.

## Product Principles

1. Everything visible works. No dead navigation, fake data shown as real, or decorative controls.
2. Craft holds up under inspection: interactions, empty states, keyboard use and mobile hold up as well as the first screenshot.
3. Familiar Kanban patterns, executed precisely. A reviewer should understand it instantly.
4. Zero setup: it opens on a convincing board and remembers changes.

## Accessibility & Inclusion

Target WCAG 2.1 AA: keyboard access to every action, visible focus, labelled icon buttons, sufficient contrast in both themes, and reduced-motion support.
