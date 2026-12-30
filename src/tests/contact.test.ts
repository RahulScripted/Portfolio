import { describe, expect, it, vi } from "vitest";
import { sendEnquiry } from "@/components/contact/lib/send";
import { isEmail, isMessage, isName } from "@/components/contact/lib/validate";
describe("contact form validation", () => {
  it("checks names, emails and messages", () => {
    expect(isName(" R ")).toBe(false);
    expect(isName("Rahul")).toBe(true);
    expect(isEmail("a@b")).toBe(false);
    expect(isEmail(" me@example.com ")).toBe(true);
    expect(isMessage("hi")).toBe(false);
  });
});
describe("sendEnquiry", () => {
  const enquiry = { name: " Rahul ", email: "me@example.com", message: " Hello there " };
  it("posts trimmed fields to Web3Forms", async () => {
    const fetcher = vi.fn(async () => Response.json({ success: true }));
    expect(await sendEnquiry(enquiry, fetcher)).toBe(true);
    const [url, init] = fetcher.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://api.web3forms.com/submit");
    const body = init.body as FormData;
    expect(body.get("name")).toBe("Rahul");
    expect(body.get("message")).toBe("Hello there");
  });
  it("reports failure on an API error or network error", async () => {
    expect(await sendEnquiry(enquiry, async () => Response.json({ success: false }))).toBe(false);
    expect(await sendEnquiry(enquiry, async () => { throw new Error("offline"); })).toBe(false);
  });
});
