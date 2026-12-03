import { useEffect, useRef } from 'react';
import { IconX } from './Icons';

const SHORTCUTS = [
  ['N', 'New task'],
  ['/', 'Search tasks'],
  ['?', 'Show this list'],
  ['Esc', 'Close drawer, menu or dialog'],
  ['Ctrl Enter', 'Save the open task'],
  ['Space, then arrows', 'Pick up a focused card and move it'],
];

export default function ShortcutsDialog({ onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dlg = ref.current;
    dlg?.showModal();
    return () => dlg?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby="shortcuts-title"
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
    >
      <div className="dialog-head">
        <h2 id="shortcuts-title">Keyboard shortcuts</h2>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
          <IconX size={16} />
        </button>
      </div>
      <dl className="shortcuts">
        {SHORTCUTS.map(([k, d]) => (
          <div key={k}>
            <dt>{k.split(', ').map(part => <kbd key={part}>{part}</kbd>)}</dt>
            <dd>{d}</dd>
          </div>
        ))}
      </dl>
    </dialog>
  );
}
