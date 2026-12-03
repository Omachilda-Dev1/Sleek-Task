---
name: Sleek Task
description: A single-person Kanban board kept like a quiet drawing office, where every task is a numbered drawing and every saved change is a revision.
colors:
  ground: "#F3F6FA"
  sheet: "#FFFFFF"
  sheet-2: "#F5F8FC"
  sheet-3: "#E9EFF7"
  line: "#D4DEEB"
  line-strong: "#A8BAD2"
  ink: "#0B1A33"
  ink-2: "#33476A"
  ink-3: "#5A6C8A"
  drafting-blue: "#1F5FBF"
  drafting-blue-strong: "#184C99"
  drafting-blue-soft: "#E3ECFA"
  redline: "#D7263D"
  redline-strong: "#B31D31"
  redline-soft: "#FCEBEE"
  prussian-rail: "#12305C"
  rail-ink: "#E4ECF8"
  rail-ink-2: "#A3BADC"
  ink-slate: "#55667F"
  ink-sky: "#6C9BDB"
  ink-amber: "#A66300"
  ink-violet: "#6347C4"
  ink-green: "#1C7A4B"
  blueprint-ground: "#0C2140"
  blueprint-sheet: "#12305A"
  blueprint-line: "#2A4E80"
  blueprint-ink: "#EEF3FB"
  blueprint-blue: "#8DB9FF"
  blueprint-redline: "#FF8391"
  blueprint-rail: "#081932"
typography:
  headline:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 680
    lineHeight: 1.45
    letterSpacing: "-0.01em"
  title-drawer:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "21px"
    fontWeight: 680
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  title-column:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 650
    lineHeight: 1.45
  title-card:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 560
    lineHeight: 1.4
  figure:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 640
    lineHeight: 1.25
    letterSpacing: "-0.01em"
    fontFeature: "'tnum'"
  body:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.45
    fontFeature: "'tnum'"
  meta:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12.5px"
    fontWeight: 400
  label:
    fontFamily: "Archivo Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 560
  id:
    fontFamily: "Geist Mono Variable, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "11.5px"
    fontWeight: 400
    fontFeature: "'tnum'"
rounded:
  sm: "3px"
  md: "4px"
  lg: "6px"
  pill: "10px"
spacing:
  board-gap: "16px"
  board-pad: "20px 24px 24px"
  card-gap: "8px"
  column-width: "288px"
  rail-width: "232px"
  topbar-height: "60px"
components:
  button-primary:
    backgroundColor: "{colors.drafting-blue}"
    textColor: "{colors.sheet}"
    rounded: "{rounded.md}"
    padding: "0 14px"
    height: "36px"
  button-primary-hover:
    backgroundColor: "{colors.drafting-blue-strong}"
  button-ghost:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.md}"
    padding: "0 14px"
    height: "36px"
  button-danger:
    backgroundColor: "{colors.redline}"
    textColor: "{colors.sheet}"
    rounded: "{rounded.md}"
    padding: "0 14px"
    height: "36px"
  input:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 10px"
    height: "38px"
  tag:
    backgroundColor: "{colors.sheet-3}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
    padding: "4px 7px"
  card:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "12px 12px 11px"
  avatar:
    backgroundColor: "{colors.drafting-blue-soft}"
    textColor: "{colors.drafting-blue}"
    size: "24px"
  rail-link-active:
    backgroundColor: "{colors.prussian-rail}"
    textColor: "{colors.sheet}"
    rounded: "{rounded.md}"
    height: "38px"
    padding: "0 10px"
---

# Design System: Sleek Task

## Overview

**Creative North Star: "The Drawing Office"**

Sleek Task is a Kanban board kept the way a quiet drawing office keeps its sheets. Every task is a numbered drawing (ST-001) with a revision letter, and every saved change goes into a revision table in the drawer. The board itself is a familiar Kanban shell: columns, cards, a drawer. The drafting world comes through in the palette, the numbering and the revision record, not in ornament. A reviewer reads a calm, ordinary board first and only later notices that every task carries a drawing number and a revision history.

The light theme is a whiteprint: blue linework on a cool sheet, near-black ink and one drafting blue. The dark theme is a blueprint: white linework on Prussian blue. Both share a plain Prussian rail. A checker's redline appears only when something is overdue or about to be destroyed. Density is that of a working tool: 14px body text, hairline rules, 3 to 6px corners, soft pill tags and almost no shadow.

An earlier pass dressed every card and summary in ruled, uppercase-labelled title-block cells, wide-axis headings and a drafting grid; the user found it tacky, and all of that was removed. The system also rejects the grey-board, indigo-accent SaaS default and the pink-blush look it replaced.

**Key Characteristics:**
- Quiet surfaces: cards end in a single meta line, summaries are a plain row of figures, column headers are a dot, a title and a count.
- One working accent (drafting blue) plus a redline kept for alarms; everything else is ink, neutral tints and linework.
- Archivo at plain weights for everything people read; Geist Mono only for drawing data such as IDs, revision letters and counts.
- Hairline 1px rules carry the structure; shadows are faint and only show lift.
- Motion is limited to short functional entrances: the drawer slide, menus, toasts and meters filling.

## Colors

A cool, nearly monochrome drafting palette: ink and blue linework on a pale sheet, with one red pen kept for alarms.

### Primary
- **Drafting Blue** (drafting-blue): the one working accent. Primary buttons, focus rings, the caret, active filters, text buttons, link hover, stars, avatars, report bars and the done meter. Its strong step is the hover state; its soft step is the fill behind avatars, active filters, drop targets and focus halos. Tags are not blue.

### Secondary
- **Checker's Redline** (redline): reserved for overdue and destructive states. Overdue due dates on cards and in tables (with an alert icon), the Overdue figure in the summary row, date inputs past due, validation errors, the Delete button and danger menu items. In the dark theme it lightens to blueprint-redline. It never decorates.

### Tertiary
- **Prussian Rail** (prussian-rail): the navigation rail's ground, a plain flat colour with no pattern. Rail text uses rail-ink and rail-ink-2; the active link is a 13% white wash. In the blueprint theme the rail deepens to blueprint-rail.

### Neutral
- **Cool Sheet Ground** (ground): the app background behind the board, lists and reports. Flat.
- **White Sheet** (sheet): cards, panels, top bar, drawer, menus.
- **Sheet Tints** (sheet-2, sheet-3): table header rows, the search well, hover fills, meter tracks; sheet-3 is also the fill of every tag.
- **Blue Linework** (line, line-strong): every hairline rule and card border; the strong step is for hover borders, dashed empty slots and unlit priority bars.
- **Drawing Ink** (ink, ink-2, ink-3): primary text; secondary text and tag text; labels, meta lines, placeholders and done-state text.

### Column inks
Each column carries a named ink, shown as the 8px dot before its header title, the square on status pills in tables and the active ring of the phone column pager. The five default columns run slate, sky, blue, ink, slate (Backlog, To do, In progress, In review, Done). Amber, violet, green and red exist only as swatches a user can pick when recolouring a column; no default uses them.

### Named Rules
**The Redline Rule.** Redline marks only what is overdue or what will be destroyed. If nothing is late and nothing is being deleted, no red appears on screen.

**The One Pen Rule.** Drafting blue is the only accent. Avatars are uniformly drafting blue on blue-soft, and stars are drafting blue. Nothing is colour-coded per person, per priority or per tag.

**The Clean Sheet Rule.** No surface carries a pattern or grid. The ground, the rail and every panel are flat colour; structure comes from hairlines.

## Typography

**Display / Body Font:** Archivo Variable (self-hosted), falling back to ui-sans-serif and system-ui
**Data Font:** Geist Mono Variable (self-hosted), falling back to ui-monospace, SFMono-Regular and Menlo

**Character:** Archivo at its normal width does all the talking: steady, slightly engineered, never decorative. Geist Mono is a small supporting voice for drawing data.

### Hierarchy
- **Headline** (680, 18px, -0.01em): the board title in the top bar. The rail wordmark is 16px at 700.
- **Title, drawer** (680, 21px, line-height 1.3): the editable task title in the drawer.
- **Title, column and panel** (650, 14–15px): column headers (14px), report panel headings (15px) and the Revisions heading (14px). Dialog and empty-state headings go to 16–17px at 700.
- **Title, card** (560, 14px, line-height 1.4): card titles. Done cards drop to ink-3.
- **Figure** (640, 20px, -0.01em, sans): the numbers in the board and report summary row; 17px on phones.
- **Body** (400, 14px, line-height 1.45, tabular numerals on): running UI text and table cells; menu items and buttons at 13.5px.
- **Meta** (400, 12.5px, ink-3): the card meta line, summary labels and panel subtitles.
- **Label** (560, 12px, ink-3, sentence case): table header cells. Drawer field labels are 12.5px at 640 in ink-2.
- **ID** (Geist Mono, 11.5–12.5px): drawing numbers on cards, in tables and in the drawer header.

### Named Rules
**The Plain Weight Rule.** Headings get their presence from weight (650–700) and a touch of negative tracking, never from width axes, font-stretch, uppercase or letter-spaced capitals. Keep heading sizes at 21px and below.

**The Lettering Rule.** Mono is for drawing data: task IDs, revision letters, dates inside date inputs and tables, avatar initials, counts (rail, column, report tables) and key caps. Labels, headers, tags, titles, descriptions and the summary figures are set in Archivo.

## Layout

The app is a fixed two-part shell: a 232px rail on the left and a main column holding a 60px top bar, then the view. On the board, a plain summary row sits under the top bar (Total, Open, Due this week, Overdue, Done with a 72px meter) at 14px 24px 2px padding and a 36px gap between figures. Below it the board scrolls horizontally: 288px columns, a 16px gap, padding of 20px 24px 24px, and a 56px fade to the ground colour at the right edge while more columns are offscreen. Column headers are 40px tall and share one baseline; card lists start 12px below and stack with an 8px gap. Column lists scroll with their scrollbar hidden.

List views (My tasks, Starred) are framed tables capped at 1180px. Reports open with their own summary row (Open, Due this week, Overdue, New this week, Done this week, Complete), then a three-column panel grid with a 16px gap capped at 1400px, with a two-column-wide panel available.

Responsive behaviour: at 1200px reports go to two columns. At 1020px the filters wrap to their own row. At 860px the rail becomes an off-canvas sheet (max 300px or 86vw) behind a scrim. At 760px the board shows one snap-paged column per viewport with a pill pager above it; tables become stacked rows and reports go to one column. At 640px the drawer becomes full-width and rises from below. At 560px the summary gap tightens to 22px and figures drop to 17px.

Scrollbars are slim: 10px webkit tracks with no arrow buttons and a line-strong rounded thumb inset 3px, darkening to ink-3 on hover; browsers without webkit scrollbars get `scrollbar-width: thin` in the same colours.

## Elevation & Depth

The system is flat and ruled. Structure comes from 1px linework and tonal steps between ground and sheet, not from shadow. Shadows are faint navy-tinted washes that show lift: a resting card barely separates from the sheet, a hovered card lifts a little more, and a dragged card or an overlay lifts clearly. In the blueprint theme the same steps use black at higher alpha.

### Shadow Vocabulary
- **Rest** (`box-shadow: 0 1px 2px rgba(11, 26, 51, 0.06)`): cards, panels, table frames, the checked segment.
- **Lift** (`box-shadow: 0 4px 14px rgba(11, 26, 51, 0.09)`): card hover.
- **Drag** (`box-shadow: 0 14px 32px rgba(11, 26, 51, 0.2)`): a card in flight, the drawer panel, the off-canvas rail.
- **Pop** (`box-shadow: 0 10px 28px rgba(11, 26, 51, 0.16), 0 1px 3px rgba(11, 26, 51, 0.08)`): menus, dialogs, toasts.

### Named Rules
**The Linework-First Rule.** If a hairline can separate two things, use the hairline. Shadow is only for showing that something has lifted off the sheet.

## Shapes

Corners are nearly square: 3px for key caps, card tools and small controls, 4px for buttons, inputs, cards and nav links, 6px for panels, menus, dialogs, toasts and table frames. Soft pills are kept for tags (10px on cards, 12px for drawer chips), the phone column pager (16px) and fully round avatars, column dots and colour swatches. Borders are 1px solid linework. Dashed line-strong borders mark empty slots (an empty column, an empty view, the add-column target). Priority bars are 3px wide with 1px corners. No line is heavier than 1px.

## Components

### Buttons
Compact, firm and square-shouldered.
- **Shape:** gently squared (4px), 36px tall, 30px in the small size.
- **Primary:** drafting blue fill, white label at 620 weight, 13.5px. It can carry a key-cap hint (N) drawn as an outlined mono chip.
- **Hover / Active:** fill moves to the strong blue; pressing nudges the button down 1px. Focus is a 2px drafting-blue outline offset 2px.
- **Ghost:** white sheet with a hairline border and ink-2 label; hover strengthens the border and the text.
- **Danger:** redline fill, used only on the confirm step of a delete. A quiet danger variant (redline text, redline-soft hover) starts the delete from the drawer footer, kept apart from the save actions.
- **Icon buttons:** 36px (28px small) square tiles, ink-2, with a sheet-3 hover fill.

### Chips
- **Tags:** neutral pills, Archivo 12px in ink-2 on sheet-3, 10px radius, 4px 7px padding. In the drawer's tag input they are 24px chips at 12px radius with a round remove button. Tags are never blue and never colour-coded.
- **Filter buttons:** hairline-bordered 36px controls; when a filter is active they turn blue-bordered on a blue-soft fill with heavier text.
- **Segmented control:** a sheet-2 well with 2px padding; the checked segment is a white sheet with a line-strong ring and the rest shadow.

### Cards / Containers
- **Corner Style:** 4px.
- **Background:** white sheet on the cool ground.
- **Shadow Strategy:** rest, lift on hover, drag in flight (see Elevation & Depth).
- **Border:** 1px linework, line-strong on hover, drafting blue while dragging. Never a coloured side stripe.
- **Anatomy:** title (12px 12px 8px), optional tags, then one meta line (12.5px, ink-3, 12px gaps, 0 12px 11px padding): the mono ID, the priority ramp, the due date with a calendar icon, and the avatar pushed to the right. An overdue date turns redline at 600 with an alert icon; a done card shows a check and "Done" and greys its title and lit ramp bars to ink-3. Cards carry no revision letter.
- **States:** search non-matches dim to 28% opacity. Star and duplicate tools appear on hover or focus, and a starred card keeps its blue star visible.

### Summary Row
A plain row of figures under the top bar on the board and on Reports: each figure is 20px at 640 in Archivo with its sentence-case label underneath at 12.5px in ink-3. No cells, rules or backgrounds. The Overdue figure turns redline when non-zero; the completion figure carries a 72px, 4px blue meter.

### Column Header
A 40px row: an 8px dot in the column ink, the title at 14px/650, then the mono count in ink-3, with column actions at the right. No underline rule.

### Inputs / Fields
- **Style:** 38px, white sheet, 1px linework border, 4px corners; select chevrons in ink-3.
- **Focus:** border turns drafting blue with a 3px blue-soft halo.
- **Error:** redline border, with a redline message below. Date inputs are set in mono at 13px and turn redline when the date is past.
- **Search:** a 36px sheet-2 well with a search glyph and a `/` key cap; on focus it turns white with the blue border and halo.

### Tables
Framed in linework at 6px with the rest shadow. Header cells are sentence case, Archivo 12px at 560 in ink-3 on a sheet-2 row ("ID", "Task", "Status"); sortable headers reveal an arrow on hover. IDs and due dates sit in mono; row titles are 580 and turn blue with an underline on hover. Status pills pair the column ink square with the column name.

### Navigation
- **Rail:** flat Prussian ground. Links are 38px rows at 520 weight in rail-ink-2, turning rail-ink on a 6% white wash on hover. The active link is white on a 13% wash at 640 weight. Counts sit right-aligned in mono. The foot holds the board name, a mono completion percentage, a 4px meter and the overdue count in a pale redline.
- **Top bar:** white sheet, hairline bottom, board title (renamable in place), search, Priority and Assignee filters, theme toggle, settings menu and the primary New task.
- **Mobile:** the rail slides in from the left over a scrim on the 260ms ease-out; a menu button takes its place in the top bar.

### Priority Ramp
A fixed three-bar ramp (bars 5, 8 and 11px tall, 3px wide, 2px apart). High lights three bars, medium two, low one. Lit bars are ink and unlit bars are line-strong. It is never coloured.

### Drawer
A modal side sheet up to 580px wide, white, with a hairline left edge and the drag shadow. It slides in 32px on the exponential ease-out (320ms) and rises from below on phones. The header is one inline 13px text row: the mono ID, then "Rev C" and "Created Nov 12" as quiet label-and-value pairs (label ink-3, value 600), with close and menu actions at the right. The footer is a fixed 64px bar over a hairline; delete is confirmed inline with a danger button.

### Revision Table (signature)
Inside the drawer, under a "Revisions" heading, a framed table (Rev / Change / By / When) with a sheet-2 sentence-case header row. Each saved edit takes the next revision letter (A at creation); column moves are listed without a letter in lighter ink. This record is where the drawing-office idea lives.

### Avatar
A 24px circle with mono initials at 9.5px, drafting blue on blue-soft and a 35% blue inner ring. Unassigned avatars are ink-3 on sheet-2 with a linework ring.

## Do's and Don'ts

### Do:
- **Do** end every card in its single meta line: mono ID, priority ramp, due date with its icon, avatar on the right.
- **Do** show summaries as a plain row of 20px figures over sentence-case 12.5px labels.
- **Do** keep every surface flat: ground #F3F6FA, a plain Prussian rail, white sheets.
- **Do** use drafting blue (#1F5FBF) as the only accent: buttons, focus, stars, avatars, bars.
- **Do** keep tags as neutral sheet-3 pills with ink-2 text.
- **Do** reserve redline (#D7263D) for overdue dates and destructive actions, and keep the destructive action apart from the save actions.
- **Do** set IDs, revision letters, date inputs, avatar initials and counts in Geist Mono; set labels, headers, tags, figures and all written text in Archivo.
- **Do** set headings at plain Archivo weights 650–700 and labels in sentence case.
- **Do** show priority with the fixed 1–3 bar ramp in ink.
- **Do** default new columns to slate / sky / blue / ink / slate; leave amber, violet, green and red as user-picked swatches.
- **Do** hold column width at 288px, the rail at 232px and the board gap at 16px.
- **Do** keep corners at 3, 4 or 6px (pills for tags and the pager) and separate regions with 1px linework.
- **Do** keep motion to short functional entrances on the 0.16, 1, 0.3, 1 ease-out: the drawer slide, menus and toasts popping in, meters filling; respect reduced motion.

### Don't:
- **Don't** put a coloured stripe down the side of a card; the column's ink lives in its header dot.
- **Don't** bring back ruled title-block cells on cards or summaries, or a revision letter on cards.
- **Don't** use uppercase or letter-spaced mono for labels or table headers.
- **Don't** use font-stretch or the width axis on headings.
- **Don't** lay a grid or pattern over the rail, board, lists or reports.
- **Don't** colour tags blue or per tag.
- **Don't** use redline for emphasis, branding or high priority.
- **Don't** colour avatars per person or priority bars per level.
- **Don't** set tags, titles or descriptions in mono.
- **Don't** fall back to a grey board with an indigo accent, or to the pink-blush look this system replaced.
- **Don't** add heavy or hard-offset shadows; depth is linework first.
