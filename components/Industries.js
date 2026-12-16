import Link from "next/link";
import { industryCards } from "@/lib/site";

const icons = {
  clinic: <><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><path d="M12 8.5v7M8.5 12h7" /></>,
  wellness: <><path d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14z" /><path d="M5 19l8-8" /></>,
  dental: <path d="M7.5 3.5c-2.3 0-4 1.8-4 4.2 0 2.4 1.2 4 1.8 6.3.6 2.6 1 6.5 2.7 6.5 1.6 0 1.7-4.6 4-4.6s2.4 4.6 4 4.6c1.7 0 2.1-3.9 2.7-6.5.6-2.3 1.8-3.9 1.8-6.3 0-2.4-1.7-4.2-4-4.2-1.9 0-2.9 1.1-4.5 1.1S9.4 3.5 7.5 3.5z" />,
  law: <><path d="M12 3.5v17M8 20.5h8M4.5 7h15" /><path d="M7 7l-3 6.2a3 3 0 006 0L7 7zM17 7l-3 6.2a3 3 0 006 0L17 7z" /></>,
  home: <><path d="M3.5 11L12 4l8.5 7" /><path d="M5.5 9.5V20h13V9.5" /><path d="M10 20v-5.5h4V20" /></>,
  build: <><path d="M3 17.5h18" /><path d="M5 17.5v-3a7 7 0 0114 0v3" /><path d="M10 7.8V5h4v2.8" /></>,
  trades: <path d="M14.6 4.3a4.8 4.8 0 00-5.8 6.1l-5.1 5.1a2.1 2.1 0 003 3l5.1-5.1a4.8 4.8 0 006.1-5.8l-2.9 2.9-2.8-.4-.4-2.8 2.8-3z" />,
};

export default function Industries() {
  return (
    <div className="ind-grid">
      {industryCards.map((c, k) => (
        <div key={c.name} className="ind-card" data-reveal style={{ "--d": `${k * 60}ms` }}>
          <span className="ind-ic" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{icons[c.icon]}</svg>
          </span>
          <h3>{c.name}</h3>
          <p>{c.line}</p>
        </div>
      ))}
      <Link href="/contact" className="ind-card ind-cta" data-reveal style={{ "--d": `${industryCards.length * 60}ms` }}>
        <span className="ind-ic" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </span>
        <h3>Your industry</h3>
        <p>If your customers search before they buy, I can help you get found first.</p>
        <span className="ind-go">Talk to me about your market</span>
      </Link>
    </div>
  );
}
