import Link from "next/link";
import { contact } from "@/lib/site";
import Arrow from "@/utilities/Arrow";
import { LINKS } from "../data/links";
export default function ContactLinks() {
  return (
    <>
      <div className="mt-8 flex items-center gap-3">
        <Arrow className="h-9 w-9 rotate-[100deg] -scale-x-100" />
        <p className="ca-hand text-[26px]">Open to new opportunities</p>
      </div>
      <a href={`mailto:${contact.email}`} className="ca-mono mt-2 text-sm font-bold text-ca-blue underline-offset-4 hover:underline">{contact.email}</a>
      <Link href="/book-call" className="ca-mono mt-3 border-b-2 border-ca-ink pb-0.5 text-xs font-bold uppercase tracking-[0.2em]">Or book a 30-minute call</Link>
      <div className="mt-7 flex gap-2 rounded-2xl bg-white/80 px-3 py-3 shadow-[0_6px_18px_rgba(25,21,16,0.12)]">
        {LINKS.map(({ href, label, Icon }) => (
          <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="ca-mono flex w-24 flex-col items-center gap-1.5 py-1 text-[11px] font-bold uppercase tracking-wider transition-transform hover:-translate-y-0.5">
            <Icon className="h-5 w-5" />
            {label}
          </a>
        ))}
      </div>
    </>
  );
}
