import { useState, useEffect, useRef } from 'react';
import { PriorityRamp } from './Bits';
import { PRIORITIES } from '../constants/colors';

/** Inline quick-add. Stays open after adding so several tasks can be entered in a row. */
export default function AddTaskForm({ onAdd, onClose }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const inputRef = useRef(null);
  const formRef = useRef(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  const submit = (e) => {
    e?.preventDefault();
    if (!title.trim()) return;
    onAdd({ title: title.trim(), priority });
    setTitle('');
    inputRef.current?.focus();
  };

  return (
    <form
      ref={formRef}
      className="quick-add"
      onSubmit={submit}
      onKeyDown={e => { if (e.key === 'Escape') { e.stopPropagation(); onClose(); } }}
      onBlur={e => { if (!formRef.current?.contains(e.relatedTarget) && !title.trim()) onClose(); }}
    >
      <label className="sr-only" htmlFor="quick-add-title">Task title</label>
      <textarea
        id="quick-add-title"
        ref={inputRef}
        rows={2}
        value={title}
        placeholder="What needs doing?"
        onChange={e => setTitle(e.target.value)}
        onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) submit(e); }}
      />
      <div className="quick-add-row">
        <div className="seg seg--sm" role="radiogroup" aria-label="Priority">
          {PRIORITIES.map(p => (
            <button
              key={p.value}
              type="button"
              role="radio"
              aria-checked={priority === p.value}
              className="seg-btn"
              onClick={() => setPriority(p.value)}
              title={`${p.label} priority`}
            >
              <PriorityRamp priority={p.value} />
            </button>
          ))}
        </div>
        <button type="button" className="btn btn--ghost btn--sm" onClick={onClose}>Cancel</button>
        <button type="submit" className="btn btn--primary btn--sm" disabled={!title.trim()}>Add</button>
      </div>
    </form>
  );
}
