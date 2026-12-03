import { useState, useRef, useEffect, useId, useCallback } from 'react';
import { IconCheck } from './Icons';

/**
 * Accessible dropdown menu.
 * items: [{ label, icon, onSelect, danger, disabled, hint, checked }] or 'separator'
 */
export default function Menu({ label, trigger, triggerClassName = 'icon-btn', align = 'end', items, menuClassName = '' }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const listRef = useRef(null);
  const id = useId();

  const close = useCallback((refocus = true) => {
    setOpen(false);
    if (refocus) buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => { if (!rootRef.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', onDown);
    listRef.current?.querySelector('[role^="menuitem"]:not([aria-disabled="true"])')?.focus();
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);

  const onKeyDown = (e) => {
    const nodes = [...(listRef.current?.querySelectorAll('[role^="menuitem"]:not([aria-disabled="true"])') || [])];
    const i = nodes.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); nodes[(i + 1) % nodes.length]?.focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); nodes[(i - 1 + nodes.length) % nodes.length]?.focus(); }
    else if (e.key === 'Home') { e.preventDefault(); nodes[0]?.focus(); }
    else if (e.key === 'End') { e.preventDefault(); nodes.at(-1)?.focus(); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); }
    else if (e.key === 'Tab') { setOpen(false); }
  };

  return (
    <div className="menu-root" ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className={`${triggerClassName}${open ? ' is-open' : ''}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        aria-label={typeof trigger === 'string' ? undefined : label}
        title={typeof trigger === 'string' ? undefined : label}
        onClick={(e) => { e.stopPropagation(); setOpen(o => !o); }}
        onKeyDown={(e) => { if (e.key === 'ArrowDown' && !open) { e.preventDefault(); setOpen(true); } }}
      >
        {trigger}
      </button>
      {open && (
        <div
          id={id}
          ref={listRef}
          role="menu"
          aria-label={label}
          className={`menu menu--${align} ${menuClassName}`}
          onKeyDown={onKeyDown}
          onClick={(e) => e.stopPropagation()}
        >
          {items.map((item, i) => item === 'separator'
            ? <div key={`sep-${i}`} className="menu-sep" role="separator" />
            : (
              <button
                key={item.label}
                type="button"
                role={item.checked === undefined ? 'menuitem' : 'menuitemradio'}
                aria-checked={item.checked === undefined ? undefined : item.checked}
                aria-disabled={item.disabled || undefined}
                tabIndex={-1}
                className={`menu-item${item.danger ? ' is-danger' : ''}${item.checked ? ' is-checked' : ''}`}
                onClick={() => {
                  if (item.disabled) return;
                  close(!item.keepFocus);
                  item.onSelect?.();
                }}
              >
                {item.icon && <span className="menu-item-icon">{item.icon}</span>}
                <span className="menu-item-label">{item.label}</span>
                {item.hint && <span className="menu-item-hint">{item.hint}</span>}
                {item.checked && <IconCheck size={15} className="menu-item-check" />}
              </button>
            ))}
        </div>
      )}
    </div>
  );
}
