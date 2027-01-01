import { describe, expect, it } from "vitest";
import { buildCsp } from "@/lib/csp";
describe("content security policy", () => {
  it("only allows scripts that carry the nonce", () => {
    const csp = buildCsp("abc123", false);
    expect(csp).toContain("script-src 'self' 'nonce-abc123' 'strict-dynamic'");
    expect(csp).not.toMatch(/script-src[^;]*'unsafe-inline'/);
    expect(csp).not.toContain("unsafe-eval");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("object-src 'none'");
    expect(csp).toContain("font-src 'self'");
    expect(csp).not.toMatch(/font-src[^;]*data:/);
    expect(csp).toContain("upgrade-insecure-requests");
  });
  it("allows eval only in development, for React's dev tooling", () => {
    expect(buildCsp("n", true)).toContain("'unsafe-eval'");
    expect(buildCsp("n", true)).not.toContain("upgrade-insecure-requests");
  });
});
