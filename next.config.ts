import type { NextConfig } from "next";
// Content-Security-Policy is set per request in src/proxy.ts (it carries a fresh nonce).
const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { qualities: [75, 90] },
  ...(process.env.BUILD_STANDALONE === "1" && { output: "standalone" }),
  // The 404 mascot is read as SVG text so its paths can be redrawn on the scribble canvas.
  turbopack: { rules: { "**/mascot-flower.svg": { type: "raw" } } },
  async redirects() {
    return [{ source: "/case-study/:id", destination: "/case-studies/:id", permanent: true }];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
        ],
      },
      { source: "/api/(.*)", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
      { source: "/sw.js", headers: [{ key: "Cache-Control", value: "public, max-age=0, must-revalidate" }] },
      { source: "/sw-register.js", headers: [{ key: "Cache-Control", value: "public, max-age=0, must-revalidate" }] },
    ];
  },
};
export default nextConfig;
