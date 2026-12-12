export default function SpinBadge({ text = "SEO • AEO • GEO • STRATEGIST • ", icon = "★", className = "badge-spin" }) {
  return (
    <div className={className} aria-hidden>
      <svg viewBox="0 0 112 112">
        <defs><path id="circ" d="M56,56 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" /></defs>
        <text fill="currentColor" fontSize="10.5" letterSpacing="3.1" fontFamily="var(--font-mono)">
          <textPath href="#circ">{text}</textPath>
        </text>
      </svg>
      <span className="core">{icon}</span>
    </div>
  );
}
