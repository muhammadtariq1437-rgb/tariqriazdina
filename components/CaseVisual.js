// Case study diagrams, drawn from counts taken off each client's live site.

function Bars({ v, tone }) {
  const max = Math.max(...v.rows.map(([, n]) => n));
  return (
    <figure className={`ill cv cv-${tone}`}>
      <div className="cv-head"><b>{v.title}</b><span>Live site</span></div>
      <ul className="cv-bars">
        {v.rows.map(([l, n]) => (
          <li key={l}>
            <span className="cv-l">{l}</span>
            <span className="cv-t"><i style={{ width: `${Math.max(8, (n / max) * 100)}%` }} /></span>
            <b>{n}</b>
          </li>
        ))}
      </ul>
      {v.chips && <div className="cv-chips">{v.chips.map((c) => <span key={c}>{c}</span>)}</div>}
      <figcaption>{v.caption}</figcaption>
    </figure>
  );
}

function Hub({ v }) {
  const n = v.nodes.length;
  const pts = v.nodes.map((t, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return [260 + Math.cos(a) * 190, 170 + Math.sin(a) * 125, t];
  });
  return (
    <figure className="ill cv cv-teal" role="img" aria-label={`${v.center.join(" ")} at the centre, linked to service pages: ${v.nodes.join(", ")}.`}>
      <div className="cv-head"><b>{v.title}</b><span>Live site</span></div>
      <svg viewBox="0 0 520 340" width="100%" aria-hidden="true">
        {pts.map(([x, y]) => <line key={`${x}${y}`} x1="260" y1="170" x2={x} y2={y} stroke="#9fd9cc" strokeWidth="1.5" strokeDasharray="4 5" />)}
        <circle cx="260" cy="170" r="66" fill="#1f6f61" />
        <text x="260" y="166" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="600">{v.center[0]}</text>
        <text x="260" y="185" textAnchor="middle" fill="#d6f3ec" fontSize="12">{v.center[1]}</text>
        {pts.map(([x, y, t]) => {
          const w = t.length * 7 + 26;
          return (
            <g key={t}>
              <rect x={x - w / 2} y={y - 15} width={w} height="30" rx="15" fill="#fff" stroke="#bfe6dc" />
              <text x={x} y={y + 4.5} textAnchor="middle" fill="#1D3041" fontSize="12" fontWeight="500">{t}</text>
            </g>
          );
        })}
      </svg>
      <figcaption>{v.caption}</figcaption>
    </figure>
  );
}

export function CaseVisual({ v }) {
  if (!v) return null;
  if (v.kind === "hub") return <Hub v={v} />;
  return <Bars v={v} tone={v.kind === "cities" ? "forest" : "iris"} />;
}
