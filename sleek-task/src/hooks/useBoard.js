import { useState, useEffect, useCallback, useMemo } from 'react';
import { createDemoBoard } from '../constants/demo';
import { loadBoard, saveBoard } from './usePersistence';
import { generateId } from '../utils/id';
import { PRIORITIES } from '../constants/colors';
import { formatDate } from '../utils/date';

const MAX_EVENTS = 400;

function logEvent(board, event) {
  const entry = { id: generateId('evt'), at: Date.now(), number: board.tasks[event.taskId]?.number, ...event };
  return { ...board, activity: [entry, ...board.activity].slice(0, MAX_EVENTS) };
}

function findColumnId(board, taskId) {
  return board.columnOrder.find(cid => board.columns[cid]?.taskIds.includes(taskId));
}

const FIELD_LABELS = {
  title: 'title', description: 'description', priority: 'priority',
  dueDate: 'due date', assignee: 'assignee', tags: 'tags',
};

/** Human summary of what changed, e.g. "Changed priority to High, due date". */
function describeChanges(before, after) {
  const changed = Object.keys(FIELD_LABELS).filter(k => {
    if (!(k in after)) return false;
    return JSON.stringify(before[k] ?? '') !== JSON.stringify(after[k] ?? '');
  });
  if (!changed.length) return null;
  const parts = changed.map(k => {
    if (k === 'priority') return `priority to ${PRIORITIES.find(p => p.value === after.priority)?.label}`;
    if (k === 'dueDate') return after.dueDate ? `due date to ${formatDate(after.dueDate)}` : 'removed due date';
    if (k === 'assignee') return after.assignee ? `assignee to ${after.assignee}` : 'removed assignee';
    return FIELD_LABELS[k];
  });
  return `Changed ${parts.join(', ')}`;
}

export function useBoard(me) {
  const [board, setBoard] = useState(() => loadBoard() || createDemoBoard());

  useEffect(() => { saveBoard(board); }, [board]);

  // ── Tasks ──
  const addTask = useCallback((columnId, data) => {
    const id = generateId('task');
    setBoard(prev => {
      const number = prev.nextNumber;
      const task = {
        id, number,
        title: data.title?.trim() || 'Untitled task',
        description: data.description || '',
        priority: data.priority || 'medium',
        dueDate: data.dueDate || '',
        assignee: data.assignee || '',
        tags: data.tags || [],
        starred: !!data.starred,
        createdAt: new Date().toISOString(),
      };
      const col = prev.columns[columnId];
      const next = {
        ...prev,
        nextNumber: number + 1,
        tasks: { ...prev.tasks, [id]: task },
        columns: { ...prev.columns, [columnId]: { ...col, taskIds: [...col.taskIds, id] } },
      };
      return logEvent(next, { taskId: id, type: 'created', text: `Created in ${col.title}`, by: me });
    });
    return id;
  }, [me]);

  const updateTask = useCallback((taskId, updates) => {
    setBoard(prev => {
      const before = prev.tasks[taskId];
      if (!before) return prev;
      const summary = describeChanges(before, updates);
      if (!summary) return prev;
      const next = { ...prev, tasks: { ...prev.tasks, [taskId]: { ...before, ...updates } } };
      return logEvent(next, { taskId, type: 'edited', text: summary, by: me });
    });
  }, [me]);

  const toggleStar = useCallback((taskId) => {
    setBoard(prev => {
      const t = prev.tasks[taskId];
      if (!t) return prev;
      return { ...prev, tasks: { ...prev.tasks, [taskId]: { ...t, starred: !t.starred } } };
    });
  }, []);

  const moveTask = useCallback((taskId, toColumnId, toIndex) => {
    setBoard(prev => {
      const fromColumnId = findColumnId(prev, taskId);
      if (!fromColumnId || !prev.columns[toColumnId]) return prev;
      const src = prev.columns[fromColumnId];
      const srcIds = src.taskIds.filter(id => id !== taskId);
      const columns = { ...prev.columns, [fromColumnId]: { ...src, taskIds: srcIds } };
      const dst = columns[toColumnId];
      const dstIds = [...dst.taskIds];
      const at = toIndex == null ? dstIds.length : Math.min(toIndex, dstIds.length);
      dstIds.splice(at, 0, taskId);
      columns[toColumnId] = { ...dst, taskIds: dstIds };
      const next = { ...prev, columns };
      if (fromColumnId === toColumnId) return next;
      const text = dst.done ? `Completed (moved from ${src.title})` : `Moved from ${src.title} to ${dst.title}`;
      return logEvent(next, { taskId, type: 'moved', text, by: me });
    });
  }, [me]);

  /** Deletes a task and returns a snapshot that restoreTask can put back. */
  const deleteTask = useCallback((taskId) => {
    let snapshot = null;
    setBoard(prev => {
      const task = prev.tasks[taskId];
      const columnId = findColumnId(prev, taskId);
      if (!task || !columnId) return prev;
      const index = prev.columns[columnId].taskIds.indexOf(taskId);
      snapshot = { task, columnId, index };
      const tasks = { ...prev.tasks };
      delete tasks[taskId];
      const col = prev.columns[columnId];
      const next = {
        ...prev, tasks,
        columns: { ...prev.columns, [columnId]: { ...col, taskIds: col.taskIds.filter(id => id !== taskId) } },
      };
      return logEvent(next, { taskId, number: task.number, type: 'deleted', text: `Deleted “${task.title}”`, by: me });
    });
    return () => snapshot;
  }, [me]);

  const restoreTask = useCallback((snapshot) => {
    if (!snapshot) return;
    setBoard(prev => {
      const { task, index } = snapshot;
      const columnId = prev.columns[snapshot.columnId] ? snapshot.columnId : prev.columnOrder[0];
      if (!columnId) return prev;
      const col = prev.columns[columnId];
      const ids = [...col.taskIds];
      ids.splice(Math.min(index, ids.length), 0, task.id);
      const next = {
        ...prev,
        tasks: { ...prev.tasks, [task.id]: task },
        columns: { ...prev.columns, [columnId]: { ...col, taskIds: ids } },
        activity: prev.activity.filter(e => !(e.taskId === task.id && e.type === 'deleted')),
      };
      return next;
    });
  }, []);

  const duplicateTask = useCallback((taskId) => {
    const id = generateId('task');
    setBoard(prev => {
      const original = prev.tasks[taskId];
      const columnId = findColumnId(prev, taskId);
      if (!original || !columnId) return prev;
      const number = prev.nextNumber;
      const copy = {
        ...original, id, number, starred: false,
        title: `${original.title} (copy)`,
        createdAt: new Date().toISOString(),
      };
      const col = prev.columns[columnId];
      const ids = [...col.taskIds];
      ids.splice(ids.indexOf(taskId) + 1, 0, id);
      const next = {
        ...prev,
        nextNumber: number + 1,
        tasks: { ...prev.tasks, [id]: copy },
        columns: { ...prev.columns, [columnId]: { ...col, taskIds: ids } },
      };
      const from = `ST-${String(original.number).padStart(3, '0')}`;
      return logEvent(next, { taskId: id, type: 'created', text: `Duplicated from ${from}`, by: me });
    });
    return id;
  }, [me]);

  // ── Columns ──
  const addColumn = useCallback(() => {
    const id = generateId('col');
    setBoard(prev => ({
      ...prev,
      columns: { ...prev.columns, [id]: { id, title: 'New column', accent: 'slate', taskIds: [] } },
      columnOrder: [...prev.columnOrder, id],
    }));
    return id;
  }, []);

  const updateColumn = useCallback((columnId, updates) => {
    setBoard(prev => ({
      ...prev,
      columns: { ...prev.columns, [columnId]: { ...prev.columns[columnId], ...updates } },
    }));
  }, []);

  const deleteColumn = useCallback((columnId) => {
    setBoard(prev => {
      if (prev.columns[columnId]?.taskIds.length) return prev;
      const columns = { ...prev.columns };
      delete columns[columnId];
      return { ...prev, columns, columnOrder: prev.columnOrder.filter(id => id !== columnId) };
    });
  }, []);

  const handleDragEnd = useCallback(({ destination, source, draggableId }) => {
    if (!destination) return;
    if (destination.droppableId === source.droppableId && destination.index === source.index) return;
    moveTask(draggableId, destination.droppableId, destination.index);
  }, [moveTask]);

  const updateTitle = useCallback((title) => {
    setBoard(prev => ({ ...prev, title }));
  }, []);

  const resetToDemo = useCallback(() => setBoard(createDemoBoard()), []);

  // ── Derived data ──
  const derived = useMemo(() => {
    const columnOf = {};
    for (const cid of board.columnOrder) {
      for (const tid of board.columns[cid]?.taskIds || []) columnOf[tid] = cid;
    }
    const revisions = {};
    for (const e of board.activity) {
      if (e.type === 'edited') revisions[e.taskId] = (revisions[e.taskId] || 0) + 1;
    }
    const isDone = (taskId) => !!board.columns[columnOf[taskId]]?.done;
    return { columnOf, revisions, isDone };
  }, [board]);

  return {
    board, ...derived,
    addTask, updateTask, toggleStar, moveTask, deleteTask, restoreTask, duplicateTask,
    addColumn, updateColumn, deleteColumn, handleDragEnd, updateTitle, resetToDemo,
  };
}
