import { careerEntries } from "@/lib/career";
import { educationEntries } from "@/lib/education";
import { contact } from "@/lib/site";
import { cn } from "@/lib/utils";
import Reveal from "@/utilities/Reveal";
import Tape from "@/utilities/Tape";
import { BOX } from "../lib/styles";
import Label from "./Label";
export default function Story() {
  const edu = educationEntries[0];
  const job = careerEntries[0];
  const cards = [
    { color: "var(--ca-pink-soft)", rotate: -1.5, title: "Where it started", body: `${edu.degree} at ${edu.institution} (${edu.dateRange}), finishing with a ${edu.highlights[0]} CGPA. Gold medals in long jump and volleyball along the way.` },
    { color: "var(--ca-yellow-soft)", rotate: 1.2, title: "Where I am now", body: `${job.role} at ${job.company} since June 2025, building fintech products used by 25K+ active customers across web and mobile.` },
    { color: "var(--ca-cyan)", rotate: -1, title: "What's next", body: `${contact.availability}, open to relocation, and looking for a team that cares about the details.` },
  ];
  return (
    <section id="story" className="pt-24">
      <Label color="var(--ca-pink)">Story</Label>
      <div className={cn(BOX, "mt-5 border-ca-pink")}>
        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1}>
              <div className="relative h-full overflow-visible px-5 py-6 shadow-[2px_3px_8px_rgba(25,21,16,0.15)]" style={{ background: c.color, transform: `rotate(${c.rotate}deg)` }}>
                <Tape color="#fffb" className="absolute left-[20%] top-0 w-14 -translate-y-1/2 -rotate-[8deg]" />
                <h3 className="font-sans text-xl font-semibold">{c.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ca-ink/80">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
