import { profiles } from "@/lib/site";

// Simple line icons in the site's style (24px grid, currentColor stroke).
const paths = {
  LinkedIn: <><rect x="3" y="3" width="18" height="18" rx="4" /><path d="M8 10.5V17M8 7.2v.01M12 17v-6.5M12 13.5a2.5 2.5 0 0 1 5 0V17" /></>,
  Facebook: <path d="M16 4h-1.8a3.2 3.2 0 0 0-3.2 3.2V21M8 11h7" />,
  Instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.3 6.7v.01" /></>,
  Google: <path d="M19.6 12h-7.3M19.6 12a7.6 7.6 0 1 1-2.2-5.4" />,
};

export function SocialIcon({ name, size = 20 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {paths[name]}
    </svg>
  );
}

// Tariq's own profiles as a row of icon links. `labels` shows the platform name next to each icon.
export default function SocialLinks({ className = "", labels = false, label = "Find me on" }) {
  if (!profiles.length) return null;
  return (
    <ul className={`social-links ${labels ? "has-labels" : ""} ${className}`.trim()} aria-label={label}>
      {profiles.map((s) => (
        <li key={s.label}>
          <a href={s.href} target="_blank" rel="noopener noreferrer" title={labels ? undefined : s.label} aria-label={labels ? undefined : `${s.label} (opens in a new tab)`}>
            <SocialIcon name={s.label} />
            {labels && <span>{s.label}<span className="sr-only"> (opens in a new tab)</span></span>}
          </a>
        </li>
      ))}
    </ul>
  );
}
