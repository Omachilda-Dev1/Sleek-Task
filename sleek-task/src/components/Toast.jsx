import { useState, useEffect, useCallback, useRef } from 'react';
import { IconCheck, IconUndo, IconX } from './Icons';

import { setToastListener } from '../utils/toast';

const LIFETIME = 3200;
const LIFETIME_WITH_ACTION = 6000;

export default function ToastRegion() {
  const [toasts, setToasts] = useState([]);
  const timers = useRef({});

  const dismiss = useCallback((id) => {
    clearTimeout(timers.current[id]);
    setToasts(prev => prev.map(t => (t.id === id ? { ...t, leaving: true } : t)));
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 180);
  }, []);

  const add = useCallback((t) => {
    setToasts(prev => [...prev.slice(-2), t]);
    timers.current[t.id] = setTimeout(() => dismiss(t.id), t.action ? LIFETIME_WITH_ACTION : LIFETIME);
  }, [dismiss]);

  useEffect(() => {
    setToastListener(add);
    return () => setToastListener(null);
  }, [add]);

  return (
    <div className="toast-region" role="status" aria-live="polite">
      {toasts.map(t => (
        <div key={t.id} className={`toast${t.leaving ? ' is-leaving' : ''}`}>
          <span className="toast-icon"><IconCheck size={14} /></span>
          <span className="toast-msg">{t.message}</span>
          {t.action && (
            <button
              type="button"
              className="toast-action"
              onClick={() => { t.action.onClick(); dismiss(t.id); }}
            >
              <IconUndo size={13} /> {t.action.label}
            </button>
          )}
          <button type="button" className="toast-close" aria-label="Dismiss" onClick={() => dismiss(t.id)}>
            <IconX size={12} />
          </button>
        </div>
      ))}
    </div>
  );
}
