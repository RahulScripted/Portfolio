import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import EnquiryForm from "@/components/contact/components/EnquiryForm";
afterEach(() => vi.unstubAllGlobals());
describe("contact form", () => {
  it("walks through both steps and sends", async () => {
    const fetchMock = vi.fn(async () => Response.json({ success: true }));
    vi.stubGlobal("fetch", fetchMock);
    const user = userEvent.setup();
    render(<EnquiryForm />);
    const next = screen.getByRole("button", { name: "Next (1/2)" });
    expect((next as HTMLButtonElement).disabled).toBe(true);
    await user.type(screen.getByLabelText("Your message"), "Let's build something");
    await user.click(next);
    const send = screen.getByRole("button", { name: "Send message" });
    expect((send as HTMLButtonElement).disabled).toBe(true);
    await user.type(screen.getByLabelText("Name"), "Asha Rao");
    await user.type(screen.getByLabelText("Email"), "asha@example.com");
    expect((send as HTMLButtonElement).disabled).toBe(false);
    await user.click(send);
    expect(await screen.findByText(/Thanks Asha/i, {}, { timeout: 3000 })).toBeTruthy();
    expect(fetchMock).toHaveBeenCalledOnce();
  });
});
