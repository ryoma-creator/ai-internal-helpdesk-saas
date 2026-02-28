import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * pdf-parse must stay out of the webpack bundle (it relies on
   * pdfjs-dist with native Node APIs).  This config is used by
   * `next build` (webpack) and Vercel.
   *
   * For local dev (Turbopack) we additionally use require() in
   * lib/pdf.ts to bypass Turbopack's broken external-module path.
   */
  serverExternalPackages: ["pdf-parse"],
};

export default nextConfig;
