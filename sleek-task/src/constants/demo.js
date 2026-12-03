// Synthetic demo board. Dates are generated relative to "now" so the board
// always opens with a believable mix of upcoming, due-soon and overdue work.

const DAY = 24 * 60 * 60 * 1000;

const COLUMNS = [
  { id: 'col_backlog',  title: 'Backlog',     accent: 'slate' },
  { id: 'col_todo',     title: 'To do',       accent: 'sky'   },
  { id: 'col_progress', title: 'In progress', accent: 'blue'  },
  { id: 'col_review',   title: 'In review',   accent: 'navy'  },
  { id: 'col_done',     title: 'Done',        accent: 'slate', done: true },
];

// [column, title, description, priority, assignee, tags, dueInDays, createdDaysAgo, revisions, starred]
const SEED = [
  ['col_backlog', 'Audit accessibility across all public-facing pages', 'Run axe-core and manual screen-reader tests on landing, pricing, and docs pages. File issues for every WCAG 2.1 AA violation found.', 'high', 'CO', ['a11y', 'audit'], -2, 21, 2, true],
  ['col_backlog', 'Evaluate WebSocket vs SSE for live updates', 'Benchmark both approaches under 10k concurrent connections. Document latency, reconnect behaviour, and infra cost differences.', 'medium', 'AK', ['research', 'infra'], 24, 2, 0, false],
  ['col_backlog', 'Define data retention and GDPR deletion policy', 'Work with legal to define retention windows per data class. Implement soft-delete and a scheduled hard-delete pipeline.', 'high', 'MJ', ['legal', 'gdpr'], 9, 16, 1, false],
  ['col_backlog', 'Spike: evaluate Turborepo for monorepo build caching', 'Set up a proof-of-concept with Turborepo. Measure cold and warm build times against the current setup.', 'low', 'ZB', ['dx', 'build'], 38, 14, 0, false],
  ['col_backlog', 'Document spacing and grid tokens for the design system', 'Export spacing, grid, and breakpoint tokens from Figma into a JSON token file. Wire them into the CSS variable pipeline.', 'medium', 'ST', ['design-system'], 17, 12, 1, false],
  ['col_todo', 'Implement rate limiting on all public API endpoints', 'Sliding-window algorithm. 100 req/min per IP, 1000 req/min per authenticated user. Return 429 with a Retry-After header.', 'high', 'CO', ['security', 'api'], 4, 11, 1, true],
  ['col_todo', 'Add OpenTelemetry tracing to the API gateway', 'Instrument inbound requests with trace IDs and export spans to Grafana Tempo. Scrub PII from span attributes.', 'medium', 'AK', ['observability'], 13, 10, 0, false],
  ['col_todo', 'Write end-to-end tests for the checkout flow', 'Cover the happy path, card decline, 3DS challenge, and coupon application in Playwright. Run in CI on every pull request.', 'high', 'MJ', ['testing', 'e2e'], 6, 9, 0, false],
  ['col_todo', 'Move the image CDN to self-hosted imgproxy', 'Deploy imgproxy, update image URLs, validate WebP/AVIF output quality, and measure the p95 TTFB change.', 'low', 'ZB', ['infra', 'perf'], 30, 5, 0, false],
  ['col_progress', 'Build real-time cursor presence for shared boards', 'Show live cursors for everyone on the same board. Sync state with Yjs and throttle cursor updates to 30 fps.', 'high', 'CO', ['realtime', 'collab'], 3, 15, 3, true],
  ['col_progress', 'Refactor auth middleware to support multi-tenancy', 'Read tenant context from JWT claims, scope every query to the tenant ID, and add cross-tenant isolation tests.', 'high', 'AK', ['auth', 'backend'], -1, 20, 2, false],
  ['col_progress', 'Redesign the notification centre', 'Group notifications by type. Add mark-all-read, category filters, and infinite scroll using the new design tokens.', 'medium', 'ST', ['ui', 'design'], 8, 13, 1, false],
  ['col_progress', 'Cut the JS bundle below 200 kB gzipped', 'Run the bundle analyzer, tree-shake lodash, replace moment.js with date-fns, and lazy-load route-level components.', 'medium', 'ZB', ['perf', 'frontend'], 11, 12, 0, false],
  ['col_review', 'Review the payment webhook handler refactor', 'Check idempotency-key handling, retry logic, and Stripe signature verification on PR #412. Leave inline comments.', 'high', 'MJ', ['review', 'payments'], 1, 8, 1, false],
  ['col_review', 'QA: mobile regression pass on iOS Safari', 'Test every critical flow on a current iPhone. Focus on date pickers, dialogs, and scroll behaviour. File bugs with repro steps.', 'medium', 'ST', ['qa', 'mobile'], 2, 7, 0, false],
  ['col_review', 'Security review of the OAuth2 PKCE flow', 'Verify code_verifier entropy, state handling, and redirect URI validation against RFC 7636.', 'high', 'CO', ['security', 'auth'], -4, 10, 1, false],
  ['col_done', 'Set up Sentry error monitoring with source maps', 'Configured the DSN, uploaded source maps from CI, and added alert rules for P0 errors. Stack traces resolve correctly.', 'high', 'AK', ['monitoring'], -6, 25, 2, false],
  ['col_done', 'Ship CSV export for all data tables', 'Streaming export with a UTF-8 BOM, column headers, and date formatting. Handles 100k rows without timing out.', 'medium', 'ZB', ['feature'], -3, 24, 1, false],
  ['col_done', 'Run 8 onboarding interviews and synthesise findings', 'Eight sessions with target users, synthesised into an affinity map. Top pain point: the step 3 form is too long.', 'medium', 'MJ', ['research', 'ux'], -8, 28, 0, false],
  ['col_done', 'Migrate CI from CircleCI to GitHub Actions', 'Ported all 14 workflows and parallelised the test suite across 4 runners. Build time fell from 18 to 6 minutes.', 'low', 'ST', ['dx', 'ci'], -10, 30, 1, false],
];

const EDIT_NOTES = ['Updated description', 'Changed due date', 'Changed priority', 'Updated tags'];

function isoDate(ms) {
  const d = new Date(ms);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function createDemoBoard(now = Date.now()) {
  const columns = {};
  for (const c of COLUMNS) columns[c.id] = { ...c, taskIds: [] };

  const tasks = {};
  const activity = [];
  let evt = 0;
  const colTitle = Object.fromEntries(COLUMNS.map(c => [c.id, c.title]));

  SEED.forEach(([colId, title, description, priority, assignee, tags, dueIn, createdAgo, revisions, starred], i) => {
    const number = i + 1;
    const id = `task_${String(number).padStart(3, '0')}`;
    const createdAt = now - createdAgo * DAY - (i % 5) * 3600 * 1000;
    tasks[id] = {
      id, number, title, description, priority, assignee, tags, starred,
      dueDate: isoDate(now + dueIn * DAY),
      createdAt: new Date(createdAt).toISOString(),
    };
    columns[colId].taskIds.push(id);

    const by = assignee;
    activity.push({ id: `evt_${++evt}`, taskId: id, number, type: 'created', text: `Created in ${colTitle.col_backlog}`, by, at: createdAt });
    for (let r = 0; r < revisions; r++) {
      const at = createdAt + (r + 1) * Math.floor((createdAgo * DAY) / (revisions + 3));
      activity.push({ id: `evt_${++evt}`, taskId: id, number, type: 'edited', text: EDIT_NOTES[(i + r) % EDIT_NOTES.length], by, at });
    }
    if (colId === 'col_done') {
      // Completed over the last few days, so the 7-day report has real numbers.
      const at = now - (number - 16) * 1.3 * DAY;
      activity.push({ id: `evt_${++evt}`, taskId: id, number, type: 'moved', text: `Completed (moved from ${colTitle.col_review})`, by, at });
    } else if (colId !== 'col_backlog') {
      const at = now - Math.max(1, Math.floor(createdAgo / 3)) * DAY + i * 600000;
      activity.push({ id: `evt_${++evt}`, taskId: id, number, type: 'moved', text: `Moved from ${colTitle.col_backlog} to ${colTitle[colId]}`, by, at });
    }
  });

  activity.sort((a, b) => b.at - a.at);

  return {
    id: 'board_001',
    title: 'Platform Roadmap',
    columnOrder: COLUMNS.map(c => c.id),
    columns,
    tasks,
    activity,
    nextNumber: SEED.length + 1,
  };
}
