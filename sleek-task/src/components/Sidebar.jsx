import { IconColumns, IconUser, IconStar, IconChart, IconX } from './Icons';

export default function Sidebar({ boardTitle, view, onNavigate, stats, me, open, onClose }) {
  const pct = stats.total ? Math.round((stats.done / stats.total) * 100) : 0;

  const NAV = [
    { id: 'board',   label: 'Board',    icon: <IconColumns size={16} />, count: stats.total },
    { id: 'mine',    label: 'My tasks', icon: <IconUser size={16} />,    count: stats.mine },
    { id: 'starred', label: 'Starred',  icon: <IconStar size={16} />,    count: stats.starred },
    { id: 'reports', label: 'Reports',  icon: <IconChart size={16} /> },
  ];

  return (
    <aside className={`rail${open ? ' is-open' : ''}`} aria-label="Workspace">
      <div className="rail-brand">
        <svg className="rail-mark" viewBox="0 0 28 28" aria-hidden="true">
          <rect x="1" y="1" width="26" height="26" rx="3" />
          <path d="M1 19h26M15 19v8M8 7h12M8 11h8" />
        </svg>
        <span className="rail-name">Sleek Task</span>
        <button type="button" className="icon-btn rail-close" onClick={onClose} aria-label="Close navigation">
          <IconX size={16} />
        </button>
      </div>

      <nav className="rail-nav">
        {NAV.map(item => (
          <a
            key={item.id}
            href={item.id === 'board' ? '#/' : `#/${item.id}`}
            className={`rail-link${view === item.id ? ' is-active' : ''}`}
            aria-current={view === item.id ? 'page' : undefined}
            onClick={(e) => { e.preventDefault(); onNavigate(item.id); }}
          >
            {item.icon}
            <span>{item.label}</span>
            {item.count != null && <span className="rail-count">{item.count}</span>}
          </a>
        ))}
      </nav>

      <div className="rail-foot">
        <div className="rail-board">
          <span className="rail-board-name">{boardTitle}</span>
          <span className="rail-board-pct">{pct}%</span>
        </div>
        <div
          className="rail-meter"
          role="progressbar"
          aria-label="Board completion"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <i style={{ width: `${pct}%` }} />
        </div>
        <p className="rail-board-sub">
          {stats.done} of {stats.total} tasks done
          {stats.overdue > 0 && <> · <span className="rail-overdue">{stats.overdue} overdue</span></>}
        </p>
        <p className="rail-me">Working as <strong>{me}</strong></p>
      </div>
    </aside>
  );
}
