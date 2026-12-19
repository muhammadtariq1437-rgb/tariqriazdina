import Link from "next/link";
import { notFound } from "next/navigation";
import { Crumbs, Schema } from "@/components/ServiceParts";
import { PostImage } from "@/components/BlogParts";
import { getVisiblePosts, getPublishedPosts, fmtDate } from "@/lib/blog";
import { site, shareImage } from "@/lib/site";

const title = "SEO, Local SEO and AI Search Guides for Business Owners";
const description = "Practical guides from Tariq Riaz Dina: audit a Google Business Profile, check how AI tools cite sources, and rewrite answers so readers can act on them.";
const live = getPublishedPosts().length > 0;

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/blog" },
  // Drafts only exist on previews; keep the index out of search until something is published.
  robots: live ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: { type: "website", images: [shareImage], title, description, url: `${site.url}/blog` },
  twitter: { card: "summary_large_image", images: [shareImage], title, description },
};

export default function BlogIndex() {
  const posts = getVisiblePosts();
  if (!posts.length) notFound();
  return (
    <>
      <section className="page-hero hero-iris">
        <div className="wrap">
          <Crumbs name="Blog" trail={[]} />
          <span className="kicker">Blog</span>
          <h1 className="h1">Guides you can use <em>without hiring anyone.</em></h1>
          <p className="lead">
            Each guide ends with a checklist or worksheet, cites the Google, OpenAI or Perplexity page behind every rule, and
            separates what you control from what you don’t.
          </p>
        </div>
      </section>

      <section className="section paper blog-list">
        <div className="wrap">
          <h2 className="sr-only">Latest guides</h2>
          <ol className="post-cards">
            {posts.map((p, i) => (
              <li key={p.slug} className="post-card">
                {/* The thumbnail repeats the linked title, so it is decorative here (alt=""). */}
                <PostImage image={p.image} decorative priority={i === 0} className="post-card-img" sizes="(max-width: 700px) calc(100vw - 80px), 300px" />
                <div className="post-card-body">
                {p.status === "draft" && <span className="badge-pending">Draft · preview only</span>}
                <h3 className="h3"><Link href={`/blog/${p.slug}`}>{p.h1}</Link></h3>
                <p>{p.summary}</p>
                <p className="post-meta">
                  {p.published ? <time dateTime={p.published}>{fmtDate(p.published)}</time> : <>Draft of <time dateTime={p.drafted}>{fmtDate(p.drafted)}</time></>}
                  {" · "}By <Link href="/about">{site.name}</Link>{" · "}{p.readMinutes} min read
                </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Schema data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog` },
        ],
      }} />
    </>
  );
}
