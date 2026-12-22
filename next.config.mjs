// Blog downloads (public/downloads) and images (public/images/blog) belong to draft
// posts until phase 7. Production returns 404 for them until this is set to true at publication.
const BLOG_DOWNLOADS_LIVE = true;
const blogPreview = process.env.BLOG_PREVIEW === "1" || process.env.VERCEL_ENV === "preview";
const hideDownloads = !BLOG_DOWNLOADS_LIVE && !blogPreview;

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  experimental: { inlineCss: true },
  images: { formats: ["image/avif", "image/webp"] },
  async rewrites() {
    return { beforeFiles: hideDownloads ? ["/downloads/:path*", "/images/blog/:path*"].map((source) => ({ source, destination: "/_hidden-download" })) : [] };
  },
  async headers() {
    return BLOG_DOWNLOADS_LIVE ? [] : ["/downloads/:path*", "/images/blog/:path*"].map((source) => ({ source, headers: [{ key: "X-Robots-Tag", value: "noindex" }] }));
  },
  async redirects() {
    return [
      // Old per-service URLs point at their hub sections. /services/seo, /aeo,
      // /geo, /local-seo and /seo-audit are real pages, so they are not listed here.
      ...["international-seo", "answer-engine-optimization", "generative-engine-optimization", "seo-consulting", "fractional-seo-strategist"]
        .map((slug) => ({ source: `/services/${slug}`, destination: `/services#${slug}`, permanent: true })),
      { source: "/case-studies", destination: "/#results", permanent: true },
      // /index renders the homepage; send it to the one canonical URL.
      { source: "/index", destination: "/", permanent: true },
      // The project's default Vercel address serves the same site: send it to the real domain.
      // (Preview deployments use other hostnames and are not affected.)
      { source: "/:path*", has: [{ type: "host", value: "tariqriazdina.vercel.app" }], destination: "https://tariqriazdina.com/:path*", permanent: true },
    ];
  },
};
export default nextConfig;
