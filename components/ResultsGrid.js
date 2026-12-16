"use client";
import { useMemo, useState } from "react";
import ResultCard from "./ResultCard";

// Responsive grid with optional industry/service filters.
// Filters appear only when they help: 4+ cases and 2+ distinct options.
export default function ResultsGrid({ items, serviceNames }) {
  const industries = useMemo(() => [...new Set(items.map((r) => r.industry).filter(Boolean))].sort(), [items]);
  const services = useMemo(() => [...new Set(items.flatMap((r) => r.services || []))], [items]);
  const [ind, setInd] = useState("all");
  const [svc, setSvc] = useState("all");
  const showInd = items.length >= 4 && industries.length >= 2;
  const showSvc = items.length >= 4 && services.length >= 2;
  const list = items.filter((r) => (ind === "all" || r.industry === ind) && (svc === "all" || (r.services || []).includes(svc)));

  return (
    <div>
      {(showInd || showSvc) && (
        <div className="filters" role="group" aria-label="Filter results">
          {showInd && (
            <label>Industry
              <select value={ind} onChange={(e) => setInd(e.target.value)}>
                <option value="all">All industries</option>
                {industries.map((i) => <option key={i} value={i}>{i}</option>)}
              </select>
            </label>
          )}
          {showSvc && (
            <label>Service
              <select value={svc} onChange={(e) => setSvc(e.target.value)}>
                <option value="all">All services</option>
                {services.map((s) => <option key={s} value={s}>{serviceNames[s] || s}</option>)}
              </select>
            </label>
          )}
          <p className="filters-count" aria-live="polite">{list.length} {list.length === 1 ? "case" : "cases"}</p>
        </div>
      )}
      {list.length ? (
        <div className="rgrid">{list.map((r) => <ResultCard key={r.slug} r={r} />)}</div>
      ) : (
        <div className="empty">
          <p><b>No cases match those filters yet.</b> Try another industry or service, or ask me about similar work on a call.</p>
          <button type="button" className="btn btn-line btn-sm" onClick={() => { setInd("all"); setSvc("all"); }}>Clear filters</button>
        </div>
      )}
    </div>
  );
}
