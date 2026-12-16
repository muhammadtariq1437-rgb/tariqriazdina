/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      // Old per-service URLs point at their hub sections. /services/seo, /aeo
      // and /geo are real pages, so they are not listed here.
      ...["local-seo", "international-seo", "seo-audit", "answer-engine-optimization", "generative-engine-optimization", "seo-consulting", "fractional-seo-strategist"]
        .map((slug) => ({ source: `/services/${slug}`, destination: `/services#${slug}`, permanent: true })),
      { source: "/case-studies", destination: "/#results", permanent: true },
    ];
  },
};
export default nextConfig;
