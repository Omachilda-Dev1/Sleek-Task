import { formatTaskNumber } from './id';

export function matchesFilters(task, { query, priority, assignee }) {
  const q = query.trim().toLowerCase();
  const inText = !q
    || task.title.toLowerCase().includes(q)
    || (task.description || '').toLowerCase().includes(q)
    || (task.tags || []).some(t => t.toLowerCase().includes(q))
    || formatTaskNumber(task.number).toLowerCase().includes(q);
  return inText && (!priority || task.priority === priority) && (!assignee || task.assignee === assignee);
}
