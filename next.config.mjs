/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/services/:slug", destination: "/services#:slug", permanent: true },
      { source: "/case-studies", destination: "/#results", permanent: true },
    ];
  },
};
export default nextConfig;
