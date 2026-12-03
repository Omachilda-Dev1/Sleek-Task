import { useMemo } from 'react';
import TitleBlock from './TitleBlock';
import { Avatar, PriorityRamp } from './Bits';
import { PRIORITIES } from '../constants/colors';
import { formatDate, isOverdue, isDueWithin, describeDue, timeAgo, daysUntil } from '../utils/date';
import { formatTaskNumber } from '../utils/id';
import { IconAlert } from './Icons';

const WEEK = 7 * 24 * 60 * 60 * 1000;

/** A table whose last column draws the value as a bar: the table is the accessible view. */
function BarTable({ caption, rows, max, unit, extraHead, extra }) {
  return (
    <table className="bar-table">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr>
          <th scope="col">{rows.headLabel}</th>
          <th scope="col" className="num">{unit}</th>
          {extraHead && <th scope="col" className="num">{extraHead}</th>}
          <th scope="col" aria-hidden="true" className="bar-col" />
        </tr>
      </thead>
      <tbody>
        {rows.items.map(r => (
          <tr key={r.key} title={`${r.labelText ?? r.key}: ${r.value} ${unit.toLowerCase()}`}>
            <th scope="row">{r.label}</th>
            <td className="num mono">{r.value}</td>
            {extra && <td className="num mono">{extra(r)}</td>}
            <td className="bar-col" aria-hidden="true">
              <span className="bar"><i style={{ width: `${max ? (r.value / max) * 100 : 0}%` }} /></span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function ReportsView({ board, store, stats, openTask }) {
  const data = useMemo(() => {
    const now = Date.now();
    const tasks = Object.values(board.tasks);
    const open = tasks.filter(t => !store.isDone(t.id));

    const byColumn = board.columnOrder.map(id => ({
      key: id, label: board.columns[id].title, labelText: board.columns[id].title, value: board.columns[id].taskIds.length,
    }));

    const people = {};
    for (const t of open) {
      const k = t.assignee || 'Unassigned';
      people[k] ??= { key: k, value: 0, overdue: 0 };
      people[k].value += 1;
      if (isOverdue(t.dueDate)) people[k].overdue += 1;
    }
    const byPerson = Object.values(people)
      .sort((a, b) => b.value - a.value || a.key.localeCompare(b.key))
      .map(p => ({ ...p, labelText: p.key, label: <span className="who">{p.key === 'Unassigned' ? null : <Avatar initials={p.key} />}{p.key}</span> }));

    const byPriority = PRIORITIES.map(p => ({
      key: p.value, labelText: p.label, label: <PriorityRamp priority={p.value} withLabel />,
      value: open.filter(t => t.priority === p.value).length,
    }));

    const attention = open
      .filter(t => isOverdue(t.dueDate) || isDueWithin(t.dueDate, 7))
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate));

    const completedEvents = board.activity.filter(e => e.type === 'moved' && e.text.startsWith('Completed') && now - e.at < WEEK);
    const created7 = board.activity.filter(e => e.type === 'created' && now - e.at < WEEK).length;

    return {
      byColumn, byPerson, byPriority, attention,
      dueSoon: open.filter(t => isDueWithin(t.dueDate, 7)).length,
      created7, completed7: new Set(completedEvents.map(e => e.taskId)).size,
      recent: board.activity.slice(0, 12),
    };
  }, [board, store]);

  const pct = stats.total ? Math.round((stats.done / stats.total) * 100) : 0;
  const maxCol = Math.max(1, ...data.byColumn.map(r => r.value));
  const maxPerson = Math.max(1, ...data.byPerson.map(r => r.value));
  const maxPrio = Math.max(1, ...data.byPriority.map(r => r.value));

  return (
    <div className="reports">
      <TitleBlock
        cells={[
          { label: 'Open', value: stats.open },
          { label: 'Due this week', value: data.dueSoon, title: 'Open tasks due within 7 days' },
          { label: 'Overdue', value: stats.overdue, alert: stats.overdue > 0 },
          { label: 'New this week', value: data.created7, title: 'Tasks created in the last 7 days' },
          { label: 'Done this week', value: data.completed7, title: 'Tasks completed in the last 7 days' },
          { label: 'Complete', value: `${pct}%`, meter: stats.total ? stats.done / stats.total : 0 },
        ]}
      />

      <div className="report-grid">
        <section className="panel">
          <h2>Tasks by status</h2>
          <BarTable caption="Tasks in each column" rows={{ headLabel: 'Column', items: data.byColumn }} max={maxCol} unit="Tasks" />
        </section>

        <section className="panel">
          <h2>Open work by person</h2>
          <BarTable
            caption="Open tasks per assignee, with overdue count"
            rows={{ headLabel: 'Assignee', items: data.byPerson }}
            max={maxPerson}
            unit="Open"
            extraHead="Overdue"
            extra={(r) => (r.overdue ? <span className="is-alert"><IconAlert size={12} /> {r.overdue}</span> : '0')}
          />
        </section>

        <section className="panel">
          <h2>Open work by priority</h2>
          <BarTable caption="Open tasks per priority" rows={{ headLabel: 'Priority', items: data.byPriority }} max={maxPrio} unit="Open" />
        </section>

        <section className="panel panel--wide">
          <h2>Needs attention <span className="panel-sub">Overdue or due within 7 days</span></h2>
          {data.attention.length === 0 ? (
            <p className="panel-empty">Nothing is overdue or due this week.</p>
          ) : (
            <table className="task-table task-table--compact">
              <thead>
                <tr><th scope="col">ID</th><th scope="col">Task</th><th scope="col">Due</th><th scope="col">When</th><th scope="col"><span className="sr-only">Assignee</span></th></tr>
              </thead>
              <tbody>
                {data.attention.map(t => {
                  const late = daysUntil(t.dueDate) < 0;
                  return (
                    <tr key={t.id}>
                      <td className="mono t-num">{formatTaskNumber(t.number)}</td>
                      <td className="t-title"><button type="button" className="row-link" onClick={() => openTask(t.id)}>{t.title}</button></td>
                      <td className="mono">{formatDate(t.dueDate)}</td>
                      <td className={late ? 'is-alert' : ''}>{late && <IconAlert size={13} />} {describeDue(t.dueDate)}</td>
                      <td><Avatar initials={t.assignee} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </section>

        <section className="panel">
          <h2>Recent activity</h2>
          {data.recent.length === 0 ? (
            <p className="panel-empty">No activity yet.</p>
          ) : (
            <ol className="feed">
              {data.recent.map(e => {
                const t = board.tasks[e.taskId];
                return (
                  <li key={e.id}>
                    <span className="mono feed-who">{e.by}</span>
                    <span className="feed-text">
                      {t
                        ? <button type="button" className="row-link" onClick={() => openTask(t.id)}>{formatTaskNumber(t.number)}</button>
                        : <s className="mono feed-gone" title="Deleted task">{e.number ? formatTaskNumber(e.number) : 'Task'}</s>}
                      {' '}{e.type === 'deleted' ? 'deleted' : e.text}
                    </span>
                    <span className="mono feed-when">{timeAgo(e.at)}</span>
                  </li>
                );
              })}
            </ol>
          )}
        </section>
      </div>
    </div>
  );
}
