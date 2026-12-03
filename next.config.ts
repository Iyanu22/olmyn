import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hides the black Next.js badge shown while developing. Errors still appear.
  devIndicators: false,
  // Addresses from earlier versions of the site.
  async redirects() {
    return [
      { source: "/training", destination: "/academy", permanent: true },
      { source: "/enroll", destination: "/academy", permanent: true },
      { source: "/work/agora", destination: "/projects/wiyanos", permanent: true },
      { source: "/work/pickup-logistics", destination: "/projects", permanent: true },
      { source: "/work/esusu-api", destination: "/projects", permanent: true },
      { source: "/work/:slug", destination: "/projects/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
