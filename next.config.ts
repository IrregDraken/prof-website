import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/researches", destination: "/research", permanent: true },
      { source: "/teachings", destination: "/teaching", permanent: true },
      { source: "/conferences-and-talks", destination: "/engagements", permanent: true },
      { source: "/awards-and-recognitions", destination: "/recognition", permanent: true },
      { source: "/media-and-outreach", destination: "/media", permanent: true },
      { source: "/privacy-policy", destination: "/privacy", permanent: true },
      { source: "/terms-and-conditions", destination: "/terms", permanent: true }
    ];
  },
  poweredByHeader: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io" }
    ]
  }
};

export default nextConfig;
