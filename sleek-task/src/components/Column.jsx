import { useState, useRef, useEffect } from 'react';
import { Droppable } from '@hello-pangea/dnd';
import TaskCard from './TaskCard';
import AddTaskForm from './AddTaskForm';
import Menu from './Menu';
import { COLUMN_ACCENTS, accentVar } from '../constants/colors';
import { matchesFilters } from '../utils/filters';
import { IconPlus, IconEdit, IconTrash, IconPalette, IconMore, IconCheck } from './Icons';

export default function Column({
  column, tasks, filters, hasFilters, matching, store, openTask,
  autoRename, onAutoRenameDone,
}) {
  const [adding, setAdding] = useState(false);
  const [renaming, setRenaming] = useState(false);
  const [draft, setDraft] = useState(column.title);
  const [pickingColor, setPickingColor] = useState(false);
  const inputRef = useRef(null);

  const startRename = () => {
    setDraft(column.title);
    setRenaming(true);
    requestAnimationFrame(() => inputRef.current?.select());
  };

  useEffect(() => {
    if (autoRename) { startRename(); onAutoRenameDone?.(); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoRename]);

  const commit = () => {
    if (draft.trim()) store.updateColumn(column.id, { title: draft.trim() });
    setRenaming(false);
  };

  const canDelete = tasks.length === 0;
  const titleId = `col-title-${column.id}`;

  return (
    <section className="column" style={{ '--col-ink': accentVar(column.accent) }} aria-labelledby={titleId}>
      <header className="column-head">
        {renaming ? (
          <input
            ref={inputRef}
            className="column-title-input"
            value={draft}
            maxLength={40}
            aria-label="Column name"
            onChange={e => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={e => {
              if (e.key === 'Enter') commit();
              if (e.key === 'Escape') setRenaming(false);
            }}
          />
        ) : (
          <h2 id={titleId} className="column-title" onDoubleClick={startRename}>
            <span className="column-dot" aria-hidden="true" />
            {column.title}
            {column.done && <IconCheck size={14} className="column-done-mark" aria-label="Completion column" />}
          </h2>
        )}
        <span className="column-count" aria-label={hasFilters ? `${matching} of ${tasks.length} match` : `${tasks.length} tasks`}>
          {hasFilters ? `${matching}/${tasks.length}` : tasks.length}
        </span>

        <div className="column-actions">
          <button type="button" className="icon-btn icon-btn--sm" aria-label={`Add task to ${column.title}`} title="Add task" onClick={() => setAdding(true)}>
            <IconPlus size={15} />
          </button>
          <Menu
            label={`${column.title} options`}
            triggerClassName="icon-btn icon-btn--sm"
            trigger={<IconMore size={15} />}
            items={[
              { label: 'Rename', icon: <IconEdit size={15} />, onSelect: startRename },
              { label: 'Change colour', icon: <IconPalette size={15} />, onSelect: () => setPickingColor(true) },
              {
                label: 'Mark as completion column',
                icon: <IconCheck size={15} />,
                checked: !!column.done,
                onSelect: () => store.updateColumn(column.id, { done: !column.done }),
              },
              'separator',
              canDelete
                ? { label: 'Delete column', icon: <IconTrash size={15} />, danger: true, onSelect: () => store.deleteColumn(column.id) }
                : { label: 'Delete column', icon: <IconTrash size={15} />, disabled: true, hint: 'Empty it first' },
            ]}
          />
        </div>
      </header>

      {pickingColor && (
        <div className="swatches" role="radiogroup" aria-label="Column colour">
          {COLUMN_ACCENTS.map(c => (
            <button
              key={c.value}
              type="button"
              role="radio"
              aria-checked={column.accent === c.value}
              aria-label={c.label}
              title={c.label}
              className="swatch"
              style={{ '--swatch': accentVar(c.value) }}
              onClick={() => { store.updateColumn(column.id, { accent: c.value }); setPickingColor(false); }}
            />
          ))}
          <button type="button" className="text-btn" onClick={() => setPickingColor(false)}>Done</button>
        </div>
      )}

      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`column-list${snapshot.isDraggingOver ? ' is-over' : ''}`}
          >
            {tasks.length === 0 && !adding && (
              <div className="column-empty">
                <span>No tasks</span>
                <button type="button" className="text-btn" onClick={() => setAdding(true)}>
                  <IconPlus size={14} /> Add one
                </button>
              </div>
            )}
            {tasks.map((task, index) => (
              <TaskCard
                key={task.id}
                task={task}
                index={index}
                isDone={!!column.done}
                dimmed={hasFilters && !matchesFilters(task, filters)}
                onOpen={openTask}
                onStar={store.toggleStar}
                onDuplicate={store.duplicateTask}
              />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>

      <div className="column-foot">
        {adding ? (
          <AddTaskForm
            onAdd={(data) => store.addTask(column.id, data)}
            onClose={() => setAdding(false)}
          />
        ) : (
          <button type="button" className="column-add" onClick={() => setAdding(true)}>
            <IconPlus size={15} /> Add task
          </button>
        )}
      </div>
    </section>
  );
}
