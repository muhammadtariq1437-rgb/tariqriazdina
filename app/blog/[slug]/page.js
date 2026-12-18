import Link from "next/link";
import { notFound } from "next/navigation";
import { Crumbs, Schema } from "@/components/ServiceParts";
import { Downloads, Src, PostImage } from "@/components/BlogParts";
import { getPost, getVisiblePosts, sources, fmtDate, SOURCES_CHECKED } from "@/lib/blog";
import { site, shareImage } from "@/lib/site";
import GbpChecklist from "@/components/posts/google-business-profile-optimization-checklist";
import GeoGuide from "@/components/posts/generative-engine-optimization";
import AeoGuide from "@/components/posts/answer-engine-optimization";

const bodies = {
  "google-business-profile-optimization-checklist": GbpChecklist,
  "generative-engine-optimization": GeoGuide,
  "answer-engine-optimization": AeoGuide,
};

// Only posts visible in this build are generated; every other slug is a real 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return getVisiblePosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  const url = `${site.url}/blog/${p.slug}`;
  const og = p.ogImage || shareImage;
  const ogAbs = { ...og, url: og.url.startsWith("http") ? og.url : `${site.url}${og.url}` };
  return {
    title: { absolute: p.titleTag },
    description: p.description,
    alternates: { canonical: `/blog/${p.slug}` },
    robots: p.status === "published" ? { index: true, follow: true } : { index: false, follow: false },
    authors: [{ name: site.name, url: `${site.url}/about` }],
    openGraph: {
      type: "article", title: p.titleTag, description: p.description, url, images: [ogAbs],
      ...(p.published && { publishedTime: p.published, modifiedTime: p.updated || p.published }),
      authors: [`${site.url}/about`],
    },
    twitter: { card: "summary_large_image", images: [{ url: ogAbs.url, alt: ogAbs.alt }], title: p.titleTag, description: p.description },
  };
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const p = getPost(slug);
  const Body = p && bodies[p.slug];
  if (!Body) notFound();
  const related = p.related.map(getPost).filter(Boolean);
  const url = `${site.url}/blog/${p.slug}`;

  return (
    <>
      {p.status === "draft" && (
        <div className="post-draft" role="note">
          <div className="wrap">Draft for review. This page only exists on preview deployments and is not indexed.</div>
        </div>
      )}
      <article className="post">
        <header className="page-hero hero-iris post-hero">
          <div className="wrap post-wrap">
            <Crumbs name={p.titleTag.replace(/ for 2027$/, "")} trail={[["/blog", "Blog"]]} />
            <h1 className="h1 post-h1">{p.h1}</h1>
            <p className="post-meta">
              By <Link href="/about" rel="author">{site.name}</Link>
              {" · "}
              {p.published ? (
                <>Published <time dateTime={p.published}>{fmtDate(p.published)}</time>{p.updated && <> · Updated <time dateTime={p.updated}>{fmtDate(p.updated)}</time></>}</>
              ) : (
                <>Draft of <time dateTime={p.drafted}>{fmtDate(p.drafted)}</time></>
              )}
              {" · "}Sources checked <time dateTime={SOURCES_CHECKED}>{fmtDate(SOURCES_CHECKED)}</time>
            </p>
          </div>
        </header>

        {p.image && (
          <div className="wrap post-wrap">
            {/* Largest element above the fold: loaded eagerly with high priority. */}
            <PostImage image={p.image} priority className="post-figure" sizes="(max-width: 840px) calc(100vw - 40px), 760px" />
          </div>
        )}

        <div className="wrap post-wrap post-body">
          {p.toc?.length > 0 && (
            <nav className="post-toc" aria-labelledby="toc-title">
              <p id="toc-title" className="post-toc-t">In this guide</p>
              <ol>{p.toc.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ol>
            </nav>
          )}

          <Body />

          {p.downloads?.length > 0 && (
            <section className="post-dl" aria-labelledby="dl-title">
              <h2 id="dl-title" className="post-h2 post-h2-sm">Downloads</h2>
              <Downloads items={p.downloads} />
            </section>
          )}

          <section className="post-sources" aria-labelledby="sources-title">
            <h2 id="sources-title" className="post-h2 post-h2-sm">Sources</h2>
            <p className="post-small">
              Each page was opened and checked against this article on {fmtDate(SOURCES_CHECKED)}. Platform features and
              policies change; check the page itself before relying on a detail.
            </p>
            <ol>
              {p.sources.map((id) => {
                const s = sources[id];
                return (
                  <li key={id}>
                    {s.publisher}, <a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a>
                    {s.updated ? `, last updated ${fmtDate(s.updated)}` : ""}.
                  </li>
                );
              })}
            </ol>
          </section>

          <section className="post-how" aria-labelledby="how-title">
            <h2 id="how-title" className="post-h2 post-h2-sm">How this guide was made</h2>
            <p className="post-small">
              An AI writing assistant drafted this guide from a brief by {site.name}. Every rule and platform feature
              was then checked against the primary sources above, and he reviews the text before it is published.
              Examples marked “illustrative” explain a method; they are not client data or test results. This note follows
              Google’s suggestion to give readers context on how automation was used. <Src id="gs-genai" />
            </p>
          </section>

          {related.length > 0 && (
            <nav className="post-related" aria-labelledby="related-title">
              <h2 id="related-title" className="post-h2 post-h2-sm">Related reading</h2>
              <ul>
                {related.map((r) => (
                  <li key={r.slug}><Link href={`/blog/${r.slug}`}>{r.h1}</Link><span>{r.goal}</span></li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </article>

      <Schema data={[
        {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: p.h1,
          description: p.description,
          url,
          mainEntityOfPage: url,
          ...(p.published && { datePublished: p.published, dateModified: p.updated || p.published }),
          ...(p.image && { image: [`${site.url}${p.image.stem}.webp`, ...(p.ogImage ? [`${site.url}${p.ogImage.url}`] : [])] }),
          author: { "@type": "Person", name: site.name, url: `${site.url}/about` },
          publisher: { "@type": "Person", name: site.name, url: site.url },
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: site.url },
            { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog` },
            { "@type": "ListItem", position: 3, name: p.titleTag, item: url },
          ],
        },
      ]} />
    </>
  );
}
