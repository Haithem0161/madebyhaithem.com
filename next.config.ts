import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

// Case studies that were merged into one: old slug -> new slug.
const renamedProjects: Record<string, string> = {
  "torch-core-backend": "torch",
  "torch-business-os": "torch",
  "studio-system": "studio-platform",
  "studio-client-portal": "studio-platform",
};

const nextConfig: NextConfig = {
  output: "standalone",
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "framer-motion",
      "three",
    ],
  },
  transpilePackages: ["three"],
  async redirects() {
    return [
      // The Arabic CV's old name. Next matches the path as sent, so take its brackets plain or encoded.
      {
        source: "/Haithem%20Mustafa%20CV%20(\\(|%28)Arabic(\\)|%29).pdf",
        destination: "/Haithem%20Mustafa%20CV%20Arabic.pdf",
        permanent: true,
      },
      ...Object.entries(renamedProjects).flatMap(([from, to]) =>
        ["", "/ar"].map((prefix) => ({
          source: `${prefix}/projects/${from}`,
          destination: `${prefix}/projects/${to}`,
          permanent: true,
        })),
      ),
    ];
  },
  async rewrites() {
    // A missing top-level file (/x.pdf) would match [locale], and Next lets a CDN keep that 404 for a year.
    // No page is at /404/x.pdf, so it gets the plain 404, which is never kept. Files that exist are served before this.
    return [{ source: "/:file([^/]+\\.[^/]+)", destination: "/404/:file" }];
  },
};

export default withNextIntl(nextConfig);
