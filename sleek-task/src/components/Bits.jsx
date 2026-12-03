import { PRIORITIES } from '../constants/colors';

export function Avatar({ initials, size = 'sm' }) {
  if (!initials) return <span className={`avatar avatar--${size} avatar--empty`} aria-label="Unassigned">–</span>;
  return (
    <span className={`avatar avatar--${size}`} title={`Assigned to ${initials}`}>
      {initials}
    </span>
  );
}

/** Priority as a fixed three-step ramp: 1, 2 or 3 filled bars. */
export function PriorityRamp({ priority, withLabel = false }) {
  const p = PRIORITIES.find(x => x.value === priority) || PRIORITIES[1];
  return (
    <span className={`ramp ramp--${p.value}`} title={`${p.label} priority`}>
      <span className="ramp-bars" aria-hidden="true">
        {[1, 2, 3].map(n => <i key={n} className={n <= p.bars ? 'is-on' : ''} />)}
      </span>
      {withLabel ? <span className="ramp-label">{p.label}</span> : <span className="sr-only">{p.label} priority</span>}
    </span>
  );
}
