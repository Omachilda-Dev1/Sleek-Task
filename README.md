# Sleek Task

A calm, keyboard-friendly Kanban board where every task has an ID and every saved change is a revision.

Sleek Task runs entirely in the browser: no account, no backend, no setup. It opens on a seeded demo board (dates are generated relative to today, so there is always a realistic mix of upcoming, due-soon and overdue work) and saves every change to `localStorage`.

![Sleek Task board, light theme](docs/screenshots/board-light.png)

## Screenshots

| Dark theme | Task details and revision history |
|---|---|
| ![Board in the dark theme](docs/screenshots/board-dark.png) | ![Task drawer with the revision table](docs/screenshots/task-drawer.png) |

| Reports | My tasks |
|---|---|
| ![Reports view](docs/screenshots/reports.png) | ![My tasks list](docs/screenshots/my-tasks.png) |

<p align="center"><img src="docs/screenshots/mobile.png" alt="Board on a phone" width="320"></p>

## Design

A calm, drafting-blue look with a Prussian-blue sidebar:

- **Light and dark themes.** A cool pale sheet with near-black ink and one drafting blue in light mode; deep Prussian blue in dark mode. Follows the OS setting, with a manual toggle.
- **Quiet cards.** Title, tags, then one meta line: task ID, a three-bar priority indicator, the due date and the owner.
- **Revisions.** Each saved edit bumps a task's revision letter (A, B, C…), and the task drawer shows the full revision history from the activity log.
- **Red is reserved** for overdue work and destructive actions.

Type is Archivo for text and Geist Mono for IDs and revision letters. Both are self-hosted.

## Features

**Board**
- Drag cards within and between columns, by mouse, touch or keyboard (Space to lift, arrows to move).
- Add, rename, recolour and delete columns. A column can't be deleted while it still holds tasks.
- Mark any column as the completion column; its tasks count as done.
- Quick-add tasks inline, several in a row.
- Star and duplicate tasks straight from a card.
- On phones, each column fills the screen and snaps, with a column pager at the top.

**Tasks**
- The drawer edits title, status, priority, due date, assignee, tags and description.
- Overdue tasks get a redline notice with how many days late they are.
- Unsaved changes are protected: closing asks before discarding.
- Delete asks for confirmation, then offers Undo.

**Views**
- **Board**, **My tasks** (assigned to the person you're working as), **Starred** and **Reports**.
- List views are sortable tables with a "show completed" toggle and real empty states.
- Reports: tasks by status, open work per person (with overdue counts), open work by priority, a "needs attention" list (overdue or due within 7 days), 7-day created/completed counts, and recent activity.
- Views live in the URL (`#/mine`, `#/starred`, `#/reports`), so reload and the back button work.

**Search and filters**
- Search across titles, descriptions, tags and IDs (e.g. `ST-012`). Non-matching cards dim instead of disappearing, and column counts show matches.
- Filter by priority and assignee.

**Keyboard**

| Key | Action |
|---|---|
| `N` | New task |
| `/` | Search |
| `?` | Shortcut list |
| `Esc` | Close drawer, menu or dialog |
| `Ctrl` + `Enter` | Save the open task |

**Accessibility**
- Keyboard access throughout, visible focus, labelled icon buttons, modal dialogs with focus trapping, and ARIA menus with arrow-key navigation.
- WCAG AA contrast in both themes. Reduced-motion preference respected.

## Tech stack

- React 19 (function components and hooks)
- Vite
- [@hello-pangea/dnd](https://github.com/hello-pangea/dnd) for drag and drop
- Plain CSS with custom properties: no UI kit, no Tailwind
- `@fontsource-variable` for self-hosted fonts

## Run it

```bash
cd sleek-task
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run lint
```

Settings → **Reset demo board** restores the seeded data at any time.

## Project structure

```
sleek-task/src/
  App.jsx               app shell: routing, filters, shortcuts, drawer state
  components/
    Sidebar.jsx         navigation rail with live counts and completion
    TopBar.jsx          board title, search, filters, theme, settings
    BoardView.jsx       drag-and-drop board, summary row, phone pager
    Column.jsx          column header, menu, colour picker, card list
    TaskCard.jsx        task card
    AddTaskForm.jsx     inline quick-add
    TaskDrawer.jsx      create/edit dialog with the revision table
    ListView.jsx        My tasks and Starred tables
    ReportsView.jsx     reports
    Menu.jsx            accessible dropdown menu
    Toast.jsx           toasts with Undo
    ShortcutsDialog.jsx keyboard shortcut list
    TitleBlock.jsx      summary figures row
    Bits.jsx, Icons.jsx avatar, priority indicator, icons
  hooks/
    useBoard.js         board state, actions and the activity log
    usePersistence.js   localStorage with a schema version guard
    useTheme.js         theme detection, toggle and persistence
  constants/            demo board generator, column inks, priorities
  utils/                dates, IDs and revision letters, filters, toast bus
  styles/               tokens.css, app.css, board.css, drawer.css, views.css
```

## License

MIT
