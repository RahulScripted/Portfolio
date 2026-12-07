import { Link } from "react-router-dom";
import { LuChevronLeft } from "react-icons/lu";
import { IllosBookingCard, type BookingContact } from "./BookingCard";

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || "2bfd616f-a72b-43ee-aa32-ff8f1b5f2f2f";
const DURATION = 30;
const SLOTS = ["09:00", "09:30", "10:00", "10:30", "11:30", "13:00", "14:30", "15:30", "16:00", "16:30", "17:00", "17:30"];

const when = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZoneName: "short",
});

// Throws on failure so the card switches to its "failed" state.
async function sendBooking(start: Date, contact: BookingContact) {
  const end = new Date(start.getTime() + DURATION * 60_000);
  const data = new FormData();
  data.append("access_key", ACCESS_KEY);
  data.append("subject", `New call request: ${when.format(start)} (${contact.name})`);
  data.append("from_name", "Portfolio website");
  data.append("name", contact.name);
  data.append("email", contact.email);
  data.append("call_start", when.format(start));
  data.append("call_end", when.format(end));
  data.append("message", `Call requested for ${when.format(start)} (${DURATION} min).`);
  const res = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { Accept: "application/json" }, body: data });
  const result = (await res.json()) as { success?: boolean };
  if (!result.success) throw new Error("Web3Forms rejected the booking");
}

export default function BookCall() {
  return (
    <div className="navoryn-theme min-h-screen bg-[var(--background)]">
      <header className="flex items-center px-5 py-3">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <LuChevronLeft className="size-4" /> Back to home
        </Link>
      </header>
      <main className="w-full overflow-x-clip px-5 pb-14 pt-16 sm:px-10 sm:pt-20 lg:px-16">
        <div className="mx-auto mb-16 max-w-3xl text-center sm:mb-20">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Let&apos;s Talk About What We Can Build Together.</h1>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Book a 30-minute intro call. Tell me about the role or the product, and we&apos;ll walk through the problem,
            the stack and how I can help. I&apos;ll confirm the time by email with the meeting link.
          </p>
        </div>
        <IllosBookingCard
          title="Intro call with Rahul"
          description="A short call to understand what you're building and where I fit in. I'll confirm the time by email with the meeting link."
          duration={DURATION}
          startDate={new Date()}
          getTimes={() => SLOTS}
          onConfirm={sendBooking}
          className="mx-auto max-w-none"
        />
      </main>
    </div>
  );
}
