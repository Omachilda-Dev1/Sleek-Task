import { useMemo, useState } from 'react';
import { Avatar, PriorityRamp } from './Bits';
import { accentVar, PRIORITIES } from '../constants/colors';
import { formatDate, isOverdue, describeDue } from '../utils/date';
import { formatTaskNumber } from '../utils/id';
import { matchesFilters } from '../utils/filters';
import { IconStar, IconAlert, IconChevronDown, IconUser } from './Icons';

const PRIO_RANK = Object.fromEntries(PRIORITIES.map((p, i) => [p.value, i]));

const SORTS = {
  due: (a, b) => (a.dueDate || '9999').localeCompare(b.dueDate || '9999'),
  priority: (a, b) => PRIO_RANK[a.priority] - PRIO_RANK[b.priority],
  status: (a, b) => a.colIndex - b.colIndex,
  number: (a, b) => a.number - b.number,
};

export default function ListView({ kind, board, store, filters, hasFilters, me, openTask, createTask }) {
  const [sort, setSort] = useState({ key: 'due', dir: 1 });
  const [showDone, setShowDone] = useState(false);

  const { rows, hiddenDone, totalForView } = useMemo(() => {
    const all = Object.values(board.tasks)
      .filter(t => (kind === 'mine' ? t.assignee === me : t.starred))
      .map(t => {
        const colId = store.columnOf[t.id];
        return { ...t, colId, colIndex: board.columnOrder.indexOf(colId), done: !!board.columns[colId]?.done };
      });
    const filtered = all.filter(t => matchesFilters(t, filters));
    const visible = filtered.filter(t => showDone || !t.done);
    const cmp = SORTS[sort.key];
    visible.sort((a, b) => cmp(a, b) * sort.dir || SORTS.due(a, b) || a.number - b.number);
    return { rows: visible, hiddenDone: filtered.length - visible.length, totalForView: all.length };
  }, [board, store.columnOf, kind, me, filters, sort, showDone]);

  const header = (key, label) => {
    const active = sort.key === key;
    return (
      <th scope="col" aria-sort={active ? (sort.dir === 1 ? 'ascending' : 'descending') : 'none'}>
        <button
          type="button"
          className={`th-sort${active ? ' is-active' : ''}${active && sort.dir === -1 ? ' is-desc' : ''}`}
          onClick={() => setSort(s => ({ key, dir: s.key === key ? -s.dir : 1 }))}
        >
          {label} <IconChevronDown size={13} />
        </button>
      </th>
    );
  };

  const intro = kind === 'mine'
    ? <>Tasks assigned to <strong>{me}</strong>. Switch who you are working as from Settings.</>
    : <>Tasks you have starred, wherever they sit on the board.</>;

  return (
    <div className="list-view">
      <div className="list-toolbar">
        <p className="list-intro">{intro}</p>
        <label className="check">
          <input type="checkbox" checked={showDone} onChange={e => setShowDone(e.target.checked)} />
          Show completed
        </label>
      </div>

      {rows.length === 0 ? (
        <div className="empty">
          {kind === 'starred' ? <IconStar size={22} /> : <IconUser size={22} />}
          <h2>
            {hasFilters && totalForView > 0
              ? 'No tasks match these filters'
              : kind === 'starred' ? 'Nothing starred yet' : `Nothing open for ${me}`}
          </h2>
          <p>
            {hasFilters && totalForView > 0
              ? 'Clear the search or filters to see the rest.'
              : kind === 'starred'
                ? 'Use the star on any card or in a task’s details to keep it here.'
                : hiddenDone > 0
                  ? `${hiddenDone} completed ${hiddenDone === 1 ? 'task is' : 'tasks are'} hidden.`
                  : 'Create a task and assign it to yourself.'}
          </p>
          {kind === 'mine' && !hasFilters && hiddenDone === 0 && (
            <button type="button" className="btn btn--primary" onClick={() => createTask()}>New task</button>
          )}
        </div>
      ) : (
        <div className="table-wrap">
          <table className="task-table">
            <thead>
              <tr>
                {header('number', 'ID')}
                <th scope="col">Task</th>
                {header('status', 'Status')}
                {header('priority', 'Priority')}
                {header('due', 'Due')}
                <th scope="col"><span className="sr-only">Assignee</span></th>
                <th scope="col"><span className="sr-only">Star</span></th>
              </tr>
            </thead>
            <tbody>
              {rows.map(t => {
                const overdue = !t.done && isOverdue(t.dueDate);
                const col = board.columns[t.colId];
                return (
                  <tr key={t.id} className={t.done ? 'is-done' : ''}>
                    <td className="mono t-num">{formatTaskNumber(t.number)}</td>
                    <td className="t-title">
                      <button type="button" className="row-link" onClick={() => openTask(t.id)}>{t.title}</button>
                      {t.tags?.length > 0 && <span className="t-tags">{t.tags.join(' · ')}</span>}
                    </td>
                    <td className="t-status">
                      <span className="status-pill" style={{ '--col-ink': accentVar(col?.accent) }}>{col?.title}</span>
                    </td>
                    <td><PriorityRamp priority={t.priority} withLabel /></td>
                    <td className={`mono t-due${overdue ? ' is-alert' : ''}`} title={t.dueDate ? describeDue(t.dueDate) : undefined}>
                      {overdue && <IconAlert size={13} />}
                      {formatDate(t.dueDate) || '—'}
                      {overdue && <span className="sr-only"> overdue</span>}
                    </td>
                    <td><Avatar initials={t.assignee} /></td>
                    <td>
                      <button
                        type="button"
                        className={`icon-btn icon-btn--sm${t.starred ? ' is-starred' : ''}`}
                        aria-pressed={!!t.starred}
                        aria-label={t.starred ? `Unstar ${formatTaskNumber(t.number)}` : `Star ${formatTaskNumber(t.number)}`}
                        onClick={() => store.toggleStar(t.id)}
                      >
                        <IconStar size={15} filled={t.starred} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {hiddenDone > 0 && (
            <p className="list-foot">{hiddenDone} completed {hiddenDone === 1 ? 'task' : 'tasks'} hidden.</p>
          )}
        </div>
      )}
    </div>
  );
}
