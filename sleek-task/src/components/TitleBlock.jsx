/** A ruled strip of labelled figures, modelled on a drawing's title block. */
export default function TitleBlock({ cells }) {
  return (
    <dl className="titleblock">
      {cells.map(c => (
        <div key={c.label} className={`tb-cell${c.wide ? ' tb-cell--wide' : ''}${c.alert ? ' is-alert' : ''}`} title={c.title}>
          <dt>{c.label}{c.title && <span className="sr-only"> ({c.title})</span>}</dt>
          <dd>
            {c.value}
            {c.meter != null && (
              <span className="tb-meter" aria-hidden="true"><i style={{ width: `${Math.round(c.meter * 100)}%` }} /></span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
