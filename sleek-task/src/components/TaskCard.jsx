import { memo } from 'react';
import { Draggable } from '@hello-pangea/dnd';
import { Avatar, PriorityRamp } from './Bits';
import { formatDate, isOverdue, describeDue } from '../utils/date';
import { formatTaskNumber } from '../utils/id';
import { IconStar, IconCopy, IconCheck, IconAlert, IconCalendar } from './Icons';

function TaskCard({ task, index, isDone, dimmed, onOpen, onStar, onDuplicate }) {
  const overdue = !isDone && isOverdue(task.dueDate);
  const number = formatTaskNumber(task.number);

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <article
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          aria-label={`${number}: ${task.title}`}
          className={[
            'card',
            isDone && 'is-done',
            overdue && 'is-overdue',
            task.starred && 'is-starred',
            snapshot.isDragging && 'is-dragging',
            dimmed && 'is-dimmed',
          ].filter(Boolean).join(' ')}
          onClick={() => onOpen(task.id)}
          onKeyDown={(e) => {
            provided.dragHandleProps?.onKeyDown?.(e);
            if (e.key === 'Enter' && e.target === e.currentTarget && !e.defaultPrevented) onOpen(task.id);
          }}
        >
          <div className="card-body">
            <h3 className="card-title">{task.title}</h3>
            <div className="card-tools">
              <button
                type="button"
                className={`card-tool${task.starred ? ' is-on' : ''}`}
                aria-label={task.starred ? 'Unstar' : 'Star'}
                aria-pressed={!!task.starred}
                title={task.starred ? 'Unstar' : 'Star'}
                onClick={(e) => { e.stopPropagation(); onStar(task.id); }}
              >
                <IconStar size={14} filled={task.starred} />
              </button>
              <button
                type="button"
                className="card-tool"
                aria-label="Duplicate"
                title="Duplicate"
                onClick={(e) => { e.stopPropagation(); onDuplicate(task.id); }}
              >
                <IconCopy size={14} />
              </button>
            </div>
          </div>

          {task.tags?.length > 0 && (
            <ul className="card-tags" aria-label="Tags">
              {task.tags.map(tag => <li key={tag}>{tag}</li>)}
            </ul>
          )}

          <div className="card-meta">
            <span className="card-id">{number}</span>
            <PriorityRamp priority={task.priority} />
            {isDone ? (
              <span className="card-due is-done"><IconCheck size={13} /> Done</span>
            ) : task.dueDate ? (
              <span className={`card-due${overdue ? ' is-alert' : ''}`} title={describeDue(task.dueDate)}>
                {overdue ? <IconAlert size={13} /> : <IconCalendar size={13} />}
                {formatDate(task.dueDate)}
                {overdue && <span className="sr-only"> (overdue)</span>}
              </span>
            ) : null}
            <span className="card-owner"><Avatar initials={task.assignee} /></span>
          </div>
        </article>
      )}
    </Draggable>
  );
}

export default memo(TaskCard);
