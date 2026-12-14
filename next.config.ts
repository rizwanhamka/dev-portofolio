import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Screenshots are text-heavy; 90 keeps small type crisp
  images: {
    qualities: [75, 90],
    // Client logos, resized on the server so the browser never hotlinks them
    remotePatterns: [
      { protocol: "https", hostname: "upload.wikimedia.org" },
      { protocol: "https", hostname: "www.ksei.co.id" },
      { protocol: "https", hostname: "www.idclear.co.id" },
      { protocol: "https", hostname: "pionir.ugm.ac.id" },
      { protocol: "https", hostname: "sv.ugm.ac.id" },
      { protocol: "https", hostname: "i.ytimg.com" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
