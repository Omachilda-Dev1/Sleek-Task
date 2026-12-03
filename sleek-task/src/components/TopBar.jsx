import { useState, useRef } from 'react';
import Menu from './Menu';
import { PriorityRamp } from './Bits';
import { PRIORITIES } from '../constants/colors';
import {
  IconSearch, IconX, IconMenu, IconSun, IconMoon, IconSettings, IconPlus,
  IconChevronDown, IconRefresh, IconKeyboard, IconEdit, IconUser,
} from './Icons';

const VIEW_TITLES = { mine: 'My tasks', starred: 'Starred', reports: 'Reports' };

export default function TopBar({
  view, board, onRename, filters, onFilters, assignees, searchRef,
  theme, onToggleTheme, me, onChangeMe, onReset, onShortcuts, onNewTask, onMenu,
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(board.title);
  const inputRef = useRef(null);

  const startRename = () => {
    setDraft(board.title);
    setEditing(true);
    requestAnimationFrame(() => inputRef.current?.select());
  };
  const commit = () => {
    if (draft.trim()) onRename(draft.trim());
    setEditing(false);
  };

  const set = (patch) => onFilters(f => ({ ...f, ...patch }));
  const priorityLabel = PRIORITIES.find(p => p.value === filters.priority)?.label;
  const hasFilters = filters.query || filters.priority || filters.assignee;
  const showFilters = view !== 'reports';

  return (
    <header className="topbar">
      <button type="button" className="icon-btn topbar-menu" onClick={onMenu} aria-label="Open navigation">
        <IconMenu size={18} />
      </button>

      <div className="topbar-title">
        {view !== 'board' ? (
          <h1>{VIEW_TITLES[view]}</h1>
        ) : editing ? (
          <input
            ref={inputRef}
            className="topbar-title-input"
            value={draft}
            aria-label="Board name"
            maxLength={60}
            onChange={e => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={e => {
              if (e.key === 'Enter') commit();
              if (e.key === 'Escape') setEditing(false);
            }}
          />
        ) : (
          <h1>
            <button type="button" className="topbar-title-btn" onClick={startRename} title="Rename board">
              {board.title}
              <IconEdit size={14} />
            </button>
          </h1>
        )}
      </div>

      {showFilters && (
        <div className="topbar-filters" role="search">
          <label className="search">
            <IconSearch size={15} />
            <span className="sr-only">Search tasks</span>
            <input
              ref={searchRef}
              type="search"
              placeholder="Search tasks, tags, IDs"
              value={filters.query}
              onChange={e => set({ query: e.target.value })}
              onKeyDown={e => { if (e.key === 'Escape') { set({ query: '' }); e.currentTarget.blur(); } }}
            />
            {!filters.query && <kbd className="search-kbd" aria-hidden="true">/</kbd>}
          </label>

          <Menu
            label="Filter by priority"
            triggerClassName={`filter-btn${filters.priority ? ' is-active' : ''}`}
            trigger={<>{filters.priority ? <PriorityRamp priority={filters.priority} /> : null}{priorityLabel || 'Priority'}<IconChevronDown size={14} /></>}
            align="start"
            items={[
              { label: 'Any priority', checked: !filters.priority, onSelect: () => set({ priority: null }) },
              'separator',
              ...PRIORITIES.map(p => ({
                label: p.label,
                icon: <PriorityRamp priority={p.value} />,
                checked: filters.priority === p.value,
                onSelect: () => set({ priority: p.value }),
              })),
            ]}
          />

          <Menu
            label="Filter by assignee"
            triggerClassName={`filter-btn${filters.assignee ? ' is-active' : ''}`}
            trigger={<>{filters.assignee || 'Assignee'}<IconChevronDown size={14} /></>}
            align="start"
            items={[
              { label: 'Anyone', checked: !filters.assignee, onSelect: () => set({ assignee: null }) },
              'separator',
              ...assignees.map(a => ({
                label: a === me ? `${a} (you)` : a,
                checked: filters.assignee === a,
                onSelect: () => set({ assignee: a }),
              })),
            ]}
          />

          {hasFilters && (
            <button type="button" className="text-btn" onClick={() => onFilters({ query: '', priority: null, assignee: null })}>
              <IconX size={14} /> Clear
            </button>
          )}
        </div>
      )}

      <div className="topbar-actions">
        <button
          type="button"
          className="icon-btn"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
        >
          {theme === 'dark' ? <IconSun size={17} /> : <IconMoon size={17} />}
        </button>

        <Menu
          label="Settings"
          trigger={<IconSettings size={17} />}
          items={[
            ...assignees.map(a => ({
              label: `Work as ${a}`,
              icon: <IconUser size={15} />,
              checked: a === me,
              onSelect: () => a !== me && onChangeMe(a),
            })),
            'separator',
            { label: 'Keyboard shortcuts', icon: <IconKeyboard size={15} />, hint: '?', onSelect: onShortcuts },
            { label: 'Reset demo board', icon: <IconRefresh size={15} />, danger: true, onSelect: onReset },
          ]}
        />

        <button type="button" className="btn btn--primary" onClick={onNewTask}>
          <IconPlus size={16} />
          <span className="btn-label">New task</span>
          <kbd className="btn-kbd" aria-hidden="true">N</kbd>
        </button>
      </div>
    </header>
  );
}
