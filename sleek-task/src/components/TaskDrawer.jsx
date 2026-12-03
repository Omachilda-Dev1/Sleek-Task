import { useState, useEffect, useRef, useMemo, useId } from 'react';
import { Avatar, PriorityRamp } from './Bits';
import { toast } from '../utils/toast';
import { PRIORITIES } from '../constants/colors';
import { formatTaskNumber, revisionLetter } from '../utils/id';
import { describeDue, isOverdue, shortDate, timeAgo } from '../utils/date';
import { IconX, IconTrash, IconStar, IconAlert, IconCalendar } from './Icons';

const EMPTY = { title: '', description: '', priority: 'medium', dueDate: '', assignee: '', tags: [] };

export default function TaskDrawer({ drawer, board, store, me, assignees, onClose }) {
  const isCreate = drawer.mode === 'create';
  const task = isCreate ? null : board.tasks[drawer.taskId];
  const initialColumn = isCreate ? drawer.columnId : store.columnOf[drawer.taskId];

  const [form, setForm] = useState(() => (task ? { ...EMPTY, ...task } : { ...EMPTY, assignee: me }));
  const [columnId, setColumnId] = useState(initialColumn);
  const [tagDraft, setTagDraft] = useState('');
  const [confirm, setConfirm] = useState(null); // 'delete' | 'discard'
  const [error, setError] = useState('');
  const dialogRef = useRef(null);
  const titleRef = useRef(null);
  const panelRef = useRef(null);
  const dateRef = useRef(null);
  const ids = useId();

  // Open as a modal: focus is trapped, Escape fires `cancel`, the page is inert.
  useEffect(() => {
    const dlg = dialogRef.current;
    dlg?.showModal();
    if (isCreate) titleRef.current?.focus();
    else panelRef.current?.focus();
    return () => dlg?.close();
  }, [isCreate]);

  // The task was deleted elsewhere (e.g. undo race); close.
  useEffect(() => { if (!isCreate && !task) onClose(); }, [isCreate, task, onClose]);

  const dirty = useMemo(() => {
    const base = task ? { ...EMPTY, ...task } : { ...EMPTY, assignee: me };
    return columnId !== initialColumn
      || Object.keys(EMPTY).some(k => JSON.stringify(form[k]) !== JSON.stringify(base[k]));
  }, [form, columnId, task, initialColumn, me]);

  const history = useMemo(
    () => (task ? board.activity.filter(e => e.taskId === task.id) : []),
    [board.activity, task],
  );

  if (!isCreate && !task) return null;

  const set = (patch) => { setForm(f => ({ ...f, ...patch })); setError(''); };

  const requestClose = () => {
    if (dirty && confirm !== 'discard') { setConfirm('discard'); return; }
    onClose();
  };

  const save = () => {
    const title = form.title.trim();
    if (!title) {
      setError('Give the task a title.');
      titleRef.current?.focus();
      return;
    }
    const data = { ...form, title, assignee: form.assignee.trim().toUpperCase() };
    if (isCreate) {
      const id = store.addTask(columnId, data);
      toast(`Created in ${board.columns[columnId]?.title}`, { action: { label: 'Undo', onClick: () => store.deleteTask(id) } });
    } else {
      store.updateTask(task.id, data);
      if (columnId !== initialColumn) store.moveTask(task.id, columnId);
      toast('Changes saved');
    }
    onClose();
  };

  const addTag = () => {
    const tag = tagDraft.trim().toLowerCase().replace(/[,\s]+/g, '-').replace(/^-|-$/g, '');
    if (tag && !form.tags.includes(tag)) set({ tags: [...form.tags, tag] });
    setTagDraft('');
  };

  const isDoneCol = !!board.columns[columnId]?.done;
  const overdue = !isDoneCol && isOverdue(form.dueDate);
  const number = task ? formatTaskNumber(task.number) : formatTaskNumber(board.nextNumber);

  // Revision letters: A at creation, then one letter per saved edit.
  let rev = 0;
  const rows = [...history].reverse().map(e => {
    const letter = e.type === 'created' ? 'A' : e.type === 'edited' ? revisionLetter(++rev) : '';
    return { ...e, letter };
  }).reverse();

  return (
    <dialog
      ref={dialogRef}
      className="drawer"
      aria-labelledby={`${ids}-heading`}
      onCancel={(e) => { e.preventDefault(); requestClose(); }}
      onClick={(e) => { if (e.target === dialogRef.current) requestClose(); }}
      onKeyDown={(e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); save(); } }}
    >
      <div className="drawer-panel" ref={panelRef} tabIndex={-1}>
        <header className="drawer-head">
          <dl className="drawer-tb">
            <div><dt className="sr-only">ID</dt><dd>{number}</dd></div>
            <div><dt>Rev</dt><dd>{isCreate ? 'A' : revisionLetter(store.revisions[task.id] || 0)}</dd></div>
            <div><dt>Created</dt><dd>{task ? shortDate(new Date(task.createdAt).getTime()) : 'Now'}</dd></div>
          </dl>
          <h2 id={`${ids}-heading`} className="sr-only">{isCreate ? 'New task' : `Edit ${number}`}</h2>
          <div className="drawer-head-actions">
            {!isCreate && (
              <button
                type="button"
                className={`icon-btn${task.starred ? ' is-starred' : ''}`}
                aria-pressed={!!task.starred}
                aria-label={task.starred ? 'Unstar task' : 'Star task'}
                title={task.starred ? 'Unstar' : 'Star'}
                onClick={() => store.toggleStar(task.id)}
              >
                <IconStar size={17} filled={task.starred} />
              </button>
            )}
            <button type="button" className="icon-btn" onClick={requestClose} aria-label="Close">
              <IconX size={18} />
            </button>
          </div>
        </header>

        <div className="drawer-body">
          <label className="sr-only" htmlFor={`${ids}-title`}>Title</label>
          <textarea
            id={`${ids}-title`}
            ref={titleRef}
            className={`drawer-title${error ? ' is-invalid' : ''}`}
            rows={2}
            value={form.title}
            placeholder={isCreate ? 'Task title' : 'Untitled task'}
            aria-invalid={!!error}
            aria-describedby={error ? `${ids}-err` : undefined}
            onChange={e => set({ title: e.target.value })}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey && !e.ctrlKey && !e.metaKey) e.preventDefault(); }}
          />
          {error && <p id={`${ids}-err`} className="field-error"><IconAlert size={14} /> {error}</p>}

          {overdue && (
            <p className="redline-note"><IconAlert size={15} /> {describeDue(form.dueDate)}. Change the due date or move it on.</p>
          )}

          <div className="fields">
            <div className="field">
              <label htmlFor={`${ids}-status`}>Status</label>
              <select id={`${ids}-status`} className="input" value={columnId} onChange={e => setColumnId(e.target.value)}>
                {board.columnOrder.map(cid => <option key={cid} value={cid}>{board.columns[cid].title}</option>)}
              </select>
            </div>

            <div className="field">
              <span className="field-label" id={`${ids}-prio`}>Priority</span>
              <div className="seg" role="radiogroup" aria-labelledby={`${ids}-prio`}>
                {PRIORITIES.map(p => (
                  <button
                    key={p.value}
                    type="button"
                    role="radio"
                    aria-checked={form.priority === p.value}
                    className="seg-btn"
                    onClick={() => set({ priority: p.value })}
                  >
                    <PriorityRamp priority={p.value} withLabel />
                  </button>
                ))}
              </div>
            </div>

            <div className="field">
              <label htmlFor={`${ids}-due`}>Due date</label>
              <div className="date-input">
                <input
                  ref={dateRef}
                  id={`${ids}-due`}
                  type="date"
                  className={`input${overdue ? ' is-alert' : ''}${form.dueDate ? '' : ' is-empty'}`}
                  value={form.dueDate}
                  onChange={e => set({ dueDate: e.target.value })}
                />
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Open calendar"
                  tabIndex={-1}
                  onClick={() => { try { dateRef.current?.showPicker(); } catch { dateRef.current?.focus(); } }}
                >
                  <IconCalendar size={16} />
                </button>
              </div>
            </div>

            <div className="field">
              <label htmlFor={`${ids}-who`}>Assignee</label>
              <div className="input-with-avatar">
                <Avatar initials={form.assignee.trim().toUpperCase()} />
                <input
                  id={`${ids}-who`}
                  className="input"
                  list={`${ids}-people`}
                  value={form.assignee}
                  maxLength={3}
                  placeholder="Initials"
                  autoComplete="off"
                  onChange={e => set({ assignee: e.target.value.toUpperCase().replace(/[^A-Z]/g, '') })}
                />
                <datalist id={`${ids}-people`}>
                  {assignees.map(a => <option key={a} value={a} />)}
                </datalist>
              </div>
            </div>

            <div className="field field--full">
              <label htmlFor={`${ids}-tags`}>Tags</label>
              <div className="tag-input" onClick={e => e.currentTarget.querySelector('input')?.focus()}>
                {form.tags.map(tag => (
                  <span key={tag} className="tag-chip">
                    {tag}
                    <button type="button" aria-label={`Remove tag ${tag}`} onClick={() => set({ tags: form.tags.filter(t => t !== tag) })}>
                      <IconX size={11} />
                    </button>
                  </span>
                ))}
                <input
                  id={`${ids}-tags`}
                  value={tagDraft}
                  placeholder={form.tags.length ? '' : 'Type a tag, press Enter'}
                  onChange={e => setTagDraft(e.target.value)}
                  onBlur={addTag}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); addTag(); }
                    if (e.key === 'Backspace' && !tagDraft && form.tags.length) set({ tags: form.tags.slice(0, -1) });
                  }}
                />
              </div>
            </div>

            <div className="field field--full">
              <label htmlFor={`${ids}-desc`}>Description</label>
              <textarea
                id={`${ids}-desc`}
                className="input input--area"
                rows={5}
                value={form.description}
                placeholder="Context, acceptance criteria, links…"
                onChange={e => set({ description: e.target.value })}
              />
            </div>
          </div>

          {!isCreate && (
            <section className="revisions" aria-labelledby={`${ids}-rev`}>
              <h3 id={`${ids}-rev`}>Revisions</h3>
              <table>
                <thead>
                  <tr><th scope="col">Rev</th><th scope="col">Change</th><th scope="col">By</th><th scope="col">When</th></tr>
                </thead>
                <tbody>
                  {rows.map(e => (
                    <tr key={e.id} className={e.letter ? '' : 'is-move'}>
                      <td className="mono">{e.letter || '·'}</td>
                      <td>{e.text}</td>
                      <td className="mono">{e.by}</td>
                      <td className="mono" title={new Date(e.at).toLocaleString()}>{timeAgo(e.at)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}
        </div>

        <footer className="drawer-foot">
          {confirm === 'delete' ? (
            <div className="confirm" role="alert">
              <span>Delete {number}? You can undo for a few seconds.</span>
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => setConfirm(null)}>Keep</button>
              <button type="button" className="btn btn--danger btn--sm" onClick={() => { store.deleteTask(task.id); onClose(); }}>Delete</button>
            </div>
          ) : confirm === 'discard' ? (
            <div className="confirm" role="alert">
              <span>Discard unsaved changes?</span>
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => setConfirm(null)}>Keep editing</button>
              <button type="button" className="btn btn--danger btn--sm" onClick={onClose}>Discard</button>
            </div>
          ) : (
            <>
              {!isCreate && (
                <button type="button" className="btn btn--danger-quiet" onClick={() => setConfirm('delete')}>
                  <IconTrash size={15} /> Delete
                </button>
              )}
              <span className="drawer-foot-gap" />
              <button type="button" className="btn btn--ghost" onClick={requestClose}>Cancel</button>
              <button type="button" className="btn btn--primary" onClick={save} disabled={!isCreate && !dirty}>
                {isCreate ? 'Create task' : 'Save'} <kbd className="btn-kbd" aria-hidden="true">Ctrl ↵</kbd>
              </button>
            </>
          )}
        </footer>
      </div>
    </dialog>
  );
}
