import Link from "next/link";
import { sources, SOURCES_CHECKED, postHref } from "@/lib/blog";

const fmtShort = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });

/** Inline citation beside a claim: publisher, page and the date shown on that page (or the date it was checked). */
export function Src({ id, children }) {
  const s = sources[id];
  if (!s) throw new Error(`Unknown source: ${id}`);
  const when = s.updated ? `updated ${fmtShort(s.updated)}` : `checked ${fmtShort(SOURCES_CHECKED)}`;
  return (
    <span className="post-cite">
      (<a href={s.url} target="_blank" rel="noopener noreferrer" title={s.publisher}>{children || s.title}</a>, {when})
    </span>
  );
}

/** A plain inline link to a source from the registry: no parentheses or dates, so it reads as part of the sentence. */
export function Ext({ id, children }) {
  const s = sources[id];
  if (!s) throw new Error(`Unknown source: ${id}`);
  return <a href={s.url} target="_blank" rel="noopener noreferrer">{children}</a>;
}

/** The 1–2 sentence answer directly under a question H2. */
export function Answer({ children }) {
  return <div className="answer-box post-answer"><p>{children}</p></div>;
}

/** Question H2 with a stable anchor. */
export function Q({ id, children }) {
  return <h2 id={id} className="post-h2">{children}</h2>;
}

export function Illustrative({ children = "Illustrative example, not client data or a real test result" }) {
  return <p className="sample-label">{children}</p>;
}

export function Note({ title, children }) {
  return (
    <aside className="post-note">
      {title && <p className="post-note-t">{title}</p>}
      {children}
    </aside>
  );
}

/** Scrollable table with a caption, readable on small screens. */
export function Table({ caption, head, rows, rowHeaders = true }) {
  return (
    <div className="table-scroll post-table" role="region" aria-label={caption} tabIndex={0}>
      <table>
        <caption>{caption}</caption>
        <thead><tr>{head.map((h, i) => <th key={i} scope="col">{h || <span className="sr-only">Aspect</span>}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (j === 0 && rowHeaders ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Printable checklist: real checkboxes so it works on screen, and prints as boxes. */
export function Checklist({ groups, id }) {
  return (
    <div className="post-checklist">
      {groups.map(([title, items], gi) => (
        <fieldset key={title}>
          <legend>{title}</legend>
          <ul>
            {items.map((item, i) => (
              <li key={i}>
                <input type="checkbox" id={`${id}-${gi}-${i}`} />
                <label htmlFor={`${id}-${gi}-${i}`}>{item}</label>
              </li>
            ))}
          </ul>
        </fieldset>
      ))}
    </div>
  );
}

export function Downloads({ items }) {
  return (
    <ul className="post-downloads">
      {items.map((d) => (
        <li key={d.href}><a href={d.href} download>{d.label}</a></li>
      ))}
    </ul>
  );
}

/** Link to another post only if it is visible in this build; otherwise plain text. */
export function PostLink({ slug, children }) {
  const href = postHref(slug);
  return href ? <Link href={href}>{children}</Link> : <>{children}</>;
}

export function Exercise({ title = "Try it on your own page", children }) {
  return (
    <section className="post-exercise" aria-labelledby="exercise-title">
      <p className="post-exercise-k">Practical exercise</p>
      <h3 id="exercise-title">{title}</h3>
      {children}
    </section>
  );
}

/** A sentence on a service page pointing to a guide. Renders nothing unless the post is visible in this build. */
export function GuideLink({ slug, before, anchor, after = "." }) {
  const href = postHref(slug);
  if (!href) return null;
  return <p className="guide-link">{before}<Link href={href}>{anchor}</Link>{after}</p>;
}

/** Responsive 16:9 post image: AVIF, then WebP, with fixed dimensions to avoid layout shift. */
export function PostImage({ image, sizes, priority = false, decorative = false, className }) {
  if (!image) return null;
  const set = (ext) => `${image.stem}-800.${ext} 800w, ${image.stem}.${ext} 1600w`;
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img
        src={`${image.stem}.webp`}
        width={image.width}
        height={image.height}
        alt={decorative ? "" : image.alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
      />
    </picture>
  );
}
