import type { NextConfig } from "next";
import { securityHeaders } from "./src/lib/security/headers";

const isProduction = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    const headers = securityHeaders(isProduction);
    return [
      {
        source: "/:path*",
        headers: Object.entries(headers).map(([key, value]) => ({
          key,
          value,
        })),
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/quantum",
        destination: "/research/post-quantum-cryptography",
        permanent: false,
      },
      {
        source: "/qbridge",
        destination: "/labs/qbridge",
        permanent: true,
      },
      {
        source: "/quancave",
        destination: "/labs/qbridge",
        permanent: true,
      },
      {
        source: "/platform",
        destination: "/labs",
        permanent: true,
      },
      {
        source: "/services",
        destination: "/capabilities",
        permanent: true,
      },
      {
        source: "/letter",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/blog",
        destination: "/intelligence",
        permanent: true,
      },
      {
        source: "/blog/:slug",
        destination: "/intelligence/:slug",
        permanent: true,
      },
      {
        source: "/news",
        destination: "/intelligence/news",
        permanent: true,
      },
      // Legacy research notes from mathnetica.com (consulting site)
      {
        source: "/research/mathnetica-tools-for-cudaq",
        destination: "/labs/cuda-q-tools",
        permanent: true,
      },
      {
        source: "/research/running-quantum-workloads-from-kubernetes",
        destination: "/research",
        permanent: true,
      },
      {
        source: "/research/designing-a-qpu-resource-model",
        destination: "/research",
        permanent: true,
      },
      {
        source: "/research/scheduling-across-heterogeneous-qpus",
        destination: "/research",
        permanent: true,
      },
      {
        source: "/research/hybrid-cpu-gpu-qpu-workflows",
        destination: "/research",
        permanent: true,
      },
      {
        source: "/research/observability-across-the-quantum-classical-boundary",
        destination: "/research",
        permanent: true,
      },
      {
        source: "/research/operating-remote-quantum-resources",
        destination: "/research",
        permanent: true,
      },
      {
        source: "/research/workload-placement-across-hybrid-targets",
        destination: "/research",
        permanent: true,
      },
      {
        source: "/research/infrastructure-automation-for-hybrid-workloads",
        destination: "/research",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
