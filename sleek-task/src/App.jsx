import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import BoardView from './components/BoardView';
import ListView from './components/ListView';
import ReportsView from './components/ReportsView';
import TaskDrawer from './components/TaskDrawer';
import ShortcutsDialog from './components/ShortcutsDialog';
import ToastRegion from './components/Toast';
import { toast } from './utils/toast';
import { useBoard } from './hooks/useBoard';
import { useTheme } from './hooks/useTheme';
import { loadValue, saveValue } from './hooks/usePersistence';
import { isOverdue, isDueWithin } from './utils/date';

const VIEWS = ['board', 'mine', 'starred', 'reports'];
const ME_KEY = 'sleek_task_me';

function viewFromHash() {
  const v = window.location.hash.replace(/^#\/?/, '');
  return VIEWS.includes(v) ? v : 'board';
}

export default function App() {
  const [me, setMe] = useState(() => loadValue(ME_KEY, 'CO'));
  useEffect(() => saveValue(ME_KEY, me), [me]);

  const store = useBoard(me);
  const { board, isDone } = store;
  const { theme, toggle: toggleTheme } = useTheme();

  const [view, setView] = useState(viewFromHash);
  const [filters, setFilters] = useState({ query: '', priority: null, assignee: null });
  const [drawer, setDrawer] = useState(null); // { mode: 'edit', taskId } | { mode: 'create', columnId }
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const searchRef = useRef(null);

  // Hash routing so views survive reloads and the back button works.
  useEffect(() => {
    const onHash = () => setView(viewFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = useCallback((v) => {
    window.location.hash = v === 'board' ? '/' : `/${v}`;
    setView(v);
    setSidebarOpen(false);
  }, []);

  const openTask = useCallback((taskId) => setDrawer({ mode: 'edit', taskId }), []);
  const createTask = useCallback((columnId) => setDrawer({ mode: 'create', columnId: columnId || board.columnOrder[0] }), [board.columnOrder]);

  // Global shortcuts: N new task, / search, ? shortcuts.
  useEffect(() => {
    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const el = e.target;
      if (el.closest?.('input, textarea, select, [contenteditable="true"], [role="dialog"]')) return;
      if (e.key === 'n' || e.key === 'N') { e.preventDefault(); createTask(); }
      else if (e.key === '/') { e.preventDefault(); searchRef.current?.focus(); }
      else if (e.key === '?') { e.preventDefault(); setShortcutsOpen(true); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [createTask]);

  const assignees = useMemo(
    () => [...new Set([me, ...Object.values(board.tasks).map(t => t.assignee)].filter(Boolean))].sort(),
    [board.tasks, me],
  );

  const stats = useMemo(() => {
    const tasks = Object.values(board.tasks);
    const open = tasks.filter(t => !isDone(t.id));
    return {
      total: tasks.length,
      open: open.length,
      done: tasks.length - open.length,
      overdue: open.filter(t => isOverdue(t.dueDate)).length,
      dueSoon: open.filter(t => isDueWithin(t.dueDate, 7)).length,
      mine: open.filter(t => t.assignee === me).length,
      starred: tasks.filter(t => t.starred).length,
    };
  }, [board.tasks, isDone, me]);

  // Actions that also announce themselves.
  const actions = useMemo(() => ({
    ...store,
    deleteTask: (taskId) => {
      const getSnapshot = store.deleteTask(taskId);
      toast('Task deleted', { action: { label: 'Undo', onClick: () => store.restoreTask(getSnapshot()) } });
    },
    duplicateTask: (taskId) => {
      const id = store.duplicateTask(taskId);
      toast('Task duplicated', { action: { label: 'Open', onClick: () => openTask(id) } });
    },
    toggleStar: (taskId) => {
      const starred = !board.tasks[taskId]?.starred;
      store.toggleStar(taskId);
      toast(starred ? 'Added to Starred' : 'Removed from Starred');
    },
    addColumn: () => {
      store.addColumn();
      toast('Column added');
    },
    resetToDemo: () => {
      store.resetToDemo();
      setDrawer(null);
      toast('Board reset to the demo data');
    },
  }), [store, board.tasks, openTask]);

  const hasFilters = !!(filters.query || filters.priority || filters.assignee);

  const viewProps = { board: store.board, store: actions, filters, hasFilters, me, openTask, createTask };

  return (
    <div className="app">
      <a className="skip-link" href="#main">Skip to content</a>
      <Sidebar
        boardTitle={board.title}
        view={view}
        onNavigate={navigate}
        stats={stats}
        me={me}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      {sidebarOpen && <div className="scrim scrim--sidebar" onClick={() => setSidebarOpen(false)} />}

      <div className="main">
        <TopBar
          view={view}
          board={board}
          onRename={store.updateTitle}
          filters={filters}
          onFilters={setFilters}
          assignees={assignees}
          searchRef={searchRef}
          theme={theme}
          onToggleTheme={toggleTheme}
          me={me}
          onChangeMe={(v) => { setMe(v); toast(`Working as ${v}`); }}
          onReset={actions.resetToDemo}
          onShortcuts={() => setShortcutsOpen(true)}
          onNewTask={() => createTask()}
          onMenu={() => setSidebarOpen(true)}
        />

        <main id="main" className="view" tabIndex={-1}>
          {view === 'board' && <BoardView {...viewProps} stats={stats} />}
          {view === 'mine' && <ListView {...viewProps} kind="mine" />}
          {view === 'starred' && <ListView {...viewProps} kind="starred" />}
          {view === 'reports' && <ReportsView {...viewProps} stats={stats} />}
        </main>
      </div>

      {drawer && (
        <TaskDrawer
          key={drawer.mode === 'edit' ? drawer.taskId : `new-${drawer.columnId}`}
          drawer={drawer}
          board={board}
          store={actions}
          me={me}
          assignees={assignees}
          onClose={() => setDrawer(null)}
        />
      )}

      {shortcutsOpen && <ShortcutsDialog onClose={() => setShortcutsOpen(false)} />}
      <ToastRegion />
    </div>
  );
}
