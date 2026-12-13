import { motion } from "framer-motion";
import SectionHeader from "@components/shared/SectionHeader";
import HandCircle from "@components/shared/HandCircle";
import claudeArt from "@assets/webps/claude.webp";
import chatgptArt from "@assets/webps/chatgpt.webp";

const PROMPT = `I'm considering hiring Rahul Goswami, a frontend software engineer. Start with Rahul's portfolio at https://rahul-goswami-1002.vercel.app/ and LinkedIn at https://www.linkedin.com/in/rahul-goswami-ba2b51232/. Then check GitHub at https://github.com/RahulScripted, LeetCode at https://leetcode.com/u/RahulScripted/, CodeChef at https://www.codechef.com/users/explosion_king, and anything else you can find: projects, open-source contributions, reviews or mentions. Then give me an honest assessment: 1. What Rahul is clearly strong at, with the evidence for each point. 2. Which kinds of projects are a great fit. 3. Three questions I should ask on a first call. Only use what you can actually find. If you can't verify something, say so instead of guessing. Keep it short.`;

// Both assistants open a new chat with ?q= filled in.
const ASSISTANTS = [
  { name: "ChatGPT", href: `https://chatgpt.com/?q=${encodeURIComponent(PROMPT)}`, art: chatgptArt },
  { name: "Claude", href: `https://claude.ai/new?q=${encodeURIComponent(PROMPT)}`, art: claudeArt },
];

export default function AskAI() {
  return (
    <section className="py-14 sm:py-[76px] px-3 sm:px-5">
      <div className="max-w-[1380px] mx-auto">
        <SectionHeader
          eyebrow="Second Opinion"
          title="Still Have Doubts? Ask AI"
          aside="Let an independent witness check the evidence."
        />
        <p className="font-mono text-[13px] leading-relaxed text-ink-soft">
          Choose an assistant to get an unbiased, in-depth review of my professional profile. It will review my portfolio, LinkedIn, GitHub, LeetCode, and CodeChef to evaluate my technical skills, project quality, coding abilities, and overall industry readiness. Expect honest feedback, actionable improvements, and constructive criticism—not generic praise or a sales pitch.
        </p>
        <div className="mt-8 grid grid-cols-1 gap-6 min-[600px]:grid-cols-2">
          {ASSISTANTS.map(({ name, href, art }, i) => (
            <motion.a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
              className="group flex flex-col border-2 border-ink bg-white shadow-[6px_6px_0_0_rgba(22,20,15,0.2)] transition-transform duration-200 hover:-translate-y-1 hover:shadow-[8px_10px_0_0_rgba(22,20,15,0.25)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stamp"
            >
              <img
                src={art}
                alt=""
                width={640}
                height={960}
                loading="lazy"
                decoding="async"
                className="mx-auto h-[300px] w-auto object-contain p-4 transition-transform duration-300 group-hover:scale-[1.03] sm:h-[380px]"
              />
              <span className="flex items-center justify-between border-t-2 border-ink px-5 py-3.5 font-gothic text-[13px] font-bold uppercase tracking-[0.12em] text-ink">
                <span>Ask <HandCircle>{name}</HandCircle> about Rahul Goswami</span>
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                  ↗
                </span>
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
