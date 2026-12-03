import { useRef, useState, useCallback, useEffect } from 'react';
import { DragDropContext } from '@hello-pangea/dnd';
import Column from './Column';
import TitleBlock from './TitleBlock';
import { IconPlus } from './Icons';
import { accentVar } from '../constants/colors';
import { matchesFilters } from '../utils/filters';

export default function BoardView({ board, store, filters, hasFilters, stats, openTask }) {
  const scrollRef = useRef(null);
  const [activeCol, setActiveCol] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [newColumnId, setNewColumnId] = useState(null);

  // Track which column is in view (used by the phone pager).
  const onScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const cols = [...el.querySelectorAll('.column')];
    const mid = el.scrollLeft + el.clientWidth / 2;
    const i = cols.findIndex(c => c.offsetLeft + c.offsetWidth > mid);
    setActiveCol(i < 0 ? cols.length - 1 : i);
    setHasMore(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  // Re-check the scroll cue whenever the board or the window resizes.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const ro = new ResizeObserver(onScroll);
    ro.observe(el);
    if (el.firstElementChild) ro.observe(el.firstElementChild);
    return () => ro.disconnect();
  }, [onScroll, board.columnOrder.length]);

  const scrollToColumn = (i) => {
    const col = scrollRef.current?.querySelectorAll('.column')[i];
    col?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
  };

  const addColumn = () => {
    const before = new Set(board.columnOrder);
    store.addColumn();
    setNewColumnId(before);
    requestAnimationFrame(() => scrollRef.current?.scrollTo({ left: scrollRef.current.scrollWidth, behavior: 'smooth' }));
  };

  return (
    <div className="board-view">
      <TitleBlock
        cells={[
          { label: 'Total', value: stats.total },
          { label: 'Open', value: stats.open },
          { label: 'Due this week', value: stats.dueSoon, title: 'Open tasks due within 7 days' },
          { label: 'Overdue', value: stats.overdue, alert: stats.overdue > 0 },
          { label: 'Done', value: `${stats.total ? Math.round((stats.done / stats.total) * 100) : 0}%`, meter: stats.total ? stats.done / stats.total : 0 },
        ]}
      />

      <nav className="col-pager" aria-label="Columns">
        {board.columnOrder.map((id, i) => {
          const col = board.columns[id];
          return (
            <button
              key={id}
              type="button"
              className={`col-pager-btn${i === activeCol ? ' is-active' : ''}`}
              style={{ '--col-ink': accentVar(col.accent) }}
              aria-current={i === activeCol ? 'true' : undefined}
              onClick={() => scrollToColumn(i)}
            >
              {col.title} <span>{col.taskIds.length}</span>
            </button>
          );
        })}
      </nav>

      <DragDropContext onDragEnd={store.handleDragEnd}>
        <div className={`board-frame${hasMore ? ' has-more' : ''}`}>
        <div className="board" ref={scrollRef} onScroll={onScroll}>
          {board.columnOrder.map(colId => {
            const column = board.columns[colId];
            if (!column) return null;
            const tasks = column.taskIds.map(id => board.tasks[id]).filter(Boolean);
            const matching = hasFilters ? tasks.filter(t => matchesFilters(t, filters)).length : null;
            return (
              <Column
                key={colId}
                column={column}
                tasks={tasks}
                filters={filters}
                hasFilters={hasFilters}
                matching={matching}
                store={store}
                openTask={openTask}
                autoRename={newColumnId instanceof Set && !newColumnId.has(colId)}
                onAutoRenameDone={() => setNewColumnId(null)}
              />
            );
          })}

          <button type="button" className="add-column" onClick={addColumn}>
            <IconPlus size={16} /> Add column
          </button>
        </div>
        </div>
      </DragDropContext>
    </div>
  );
}
