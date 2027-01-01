"use client";

import { motion, useReducedMotion } from "framer-motion";
import Tape from "@/utilities/Tape";
import {
  ARCHITECTURE_BY_ID,
  TONE_STYLES,
  type ArchNode,
  type ArchitectureSpec,
  type LayerTone,
} from "./ArchitectureData";

function NodeIcon({ tone }: { tone: LayerTone }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 text-white"
      aria-hidden="true"
    >
      {tone === "green" && (
        <>
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </>
      )}
      {tone === "blue" && (
        <>
          <path d="M12 3 3 8l9 5 9-5-9-5Z" />
          <path d="m3 13 9 5 9-5" />
        </>
      )}
      {tone === "yellow" && <path d="M13 2 3 14h8l-1 8 10-12h-8l1-8Z" />}
      {tone === "pink" && (
        <>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
          <path d="m9 12 2 2 4-4" />
        </>
      )}
      {tone === "orange" && (
        <>
          <rect x="3" y="4" width="18" height="7" rx="1.5" />
          <rect x="3" y="13" width="18" height="7" rx="1.5" />
          <circle cx="7" cy="7.5" r="1" fill="currentColor" />
          <circle cx="7" cy="16.5" r="1" fill="currentColor" />
        </>
      )}
    </svg>
  );
}

function FlowCard({ node, delay = 0 }: { node: ArchNode; delay?: number }) {
  const tone = TONE_STYLES[node.tone];
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 12, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={reduce ? undefined : { y: -3, x: -1 }}
      transition={{ duration: 0.32, delay }}
      className="group relative flex items-start gap-3 border-2 border-ca-ink bg-white p-3.5"
    >
      <div
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-ca-ink"
        style={{ backgroundColor: tone.bg }}
      >
        <NodeIcon tone={node.tone} />
      </div>
      <div className="min-w-0 flex-1 text-left">
        <div className="flex flex-wrap items-center justify-between gap-1">
          <p className="ca-mono text-xs font-bold uppercase tracking-[0.08em] text-ca-ink">
            {node.label}
          </p>
          <span
            className="ca-mono rounded-sm border border-ca-ink/40 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em] text-ca-ink"
            style={{ backgroundColor: tone.soft }}
          >
            {node.layer}
          </span>
        </div>
        <p className="mt-1 font-sans text-xs leading-snug text-ca-ink/75">{node.sublabel}</p>
      </div>
    </motion.div>
  );
}

function HorizontalPipeline({ spec }: { spec: ArchitectureSpec }) {
  const reduce = useReducedMotion();
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-stretch">
      {spec.tiers.map((tier, ti) => (
        <div key={tier.id} className="contents">
          <div className="flex flex-col gap-3 border-2 border-dashed border-ca-ink/30 bg-ca-surface/60 p-3.5">
            <div className="flex items-center justify-between gap-2 border-b border-ca-ink/15 pb-2">
              <span className="ca-mono text-[10px] font-bold uppercase tracking-[0.14em] text-ca-ink/75">
                {tier.name}
              </span>
              <span className="ca-mono rounded-sm border border-ca-ink/30 bg-ca-chrome px-1.5 py-0.5 text-[9px] font-bold uppercase text-ca-ink">
                {tier.badge}
              </span>
            </div>
            <div className="flex flex-col gap-2.5">
              {tier.nodes.map((node, ni) => (
                <FlowCard key={node.id} node={node} delay={ti * 0.08 + ni * 0.05} />
              ))}
            </div>
          </div>
          {ti < spec.tiers.length - 1 && (
            <div className="flex items-center justify-center py-1 lg:py-0" aria-hidden="true">
              <motion.span
                animate={reduce ? undefined : { x: [0, 4, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                className="ca-mono inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-ca-ink bg-ca-yellow text-sm font-bold text-[#0e0e11] max-lg:rotate-90"
              >
                →
              </motion.span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function HubSpokeLayout({ spec }: { spec: ArchitectureSpec }) {
  const reduce = useReducedMotion();
  const [clientTier, securityTier, serviceTier] = spec.tiers;
  return (
    <div className="space-y-4">
      {/* Top: Client Apps */}
      <div>
        <span className="ca-mono mb-2 block text-[10px] font-bold uppercase tracking-[0.16em] text-ca-ink/65">
          {clientTier.name}
        </span>
        <div className="grid gap-3 sm:grid-cols-3">
          {clientTier.nodes.map((n, i) => (
            <FlowCard key={n.id} node={n} delay={i * 0.05} />
          ))}
        </div>
      </div>

      {/* Central Security Hub Banner */}
      <div className="relative flex flex-col items-center">
        <div className="h-4 w-[2px] border-l-2 border-dashed border-ca-ink/40" aria-hidden="true" />
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          className="w-full border-2 border-ca-ink bg-ca-cyan/50 p-4"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="ca-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ca-ink">
              ◆ PROTECTED API GATEWAY · SINGLE SOURCE OF TRUTH
            </span>
            <span className="ca-mono rounded-full border border-ca-ink bg-ca-yellow px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-[#0e0e11]">
              {securityTier.badge}
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {securityTier.nodes.map((n, i) => (
              <FlowCard key={n.id} node={n} delay={0.1 + i * 0.06} />
            ))}
          </div>
        </motion.div>
        <div className="h-4 w-[2px] border-l-2 border-dashed border-ca-ink/40" aria-hidden="true" />
      </div>

      {/* Bottom: Core Services */}
      <div>
        <span className="ca-mono mb-2 block text-[10px] font-bold uppercase tracking-[0.16em] text-ca-ink/65">
          {serviceTier.name}
        </span>
        <div className="grid gap-3 sm:grid-cols-3">
          {serviceTier.nodes.map((n, i) => (
            <FlowCard key={n.id} node={n} delay={0.2 + i * 0.05} />
          ))}
        </div>
      </div>
    </div>
  );
}

function SwimlaneJourneyLayout({ spec }: { spec: ArchitectureSpec }) {
  const [appTier, stateTier, netTier] = spec.tiers;
  const steps = ["01 Onboarding", "02 KYC Verify", "03 Offer Rules", "04 Disbursal"];
  return (
    <div className="grid gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
      {/* Left: Vertical Mobile Journey Ladder */}
      <div className="border-2 border-ca-ink bg-ca-mint/35 p-4">
        <span className="ca-mono mb-3 block text-[10px] font-bold uppercase tracking-[0.16em] text-ca-ink">
          Mobile Journey Flow
        </span>
        <ol className="relative space-y-3 border-l-2 border-dashed border-ca-ink/45 pl-4">
          {steps.map((step, i) => (
            <li key={step} className="relative">
              <span
                className="absolute -left-[22px] top-2 h-3 w-3 rounded-full border-2 border-ca-ink bg-ca-yellow"
                aria-hidden="true"
              />
              <div className="border-2 border-ca-ink bg-white px-3 py-2 text-left">
                <span className="ca-mono text-[11px] font-bold uppercase tracking-[0.08em] text-ca-ink">
                  {step}
                </span>
                <p className="font-sans text-[11px] text-ca-ink/65">
                  {i === 0
                    ? "Auth & profile setup"
                    : i === 1
                      ? "Async doc checks"
                      : i === 2
                        ? "Backend-driven config"
                        : "Retry-safe settlement"}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Right: Stacked Architecture Lanes */}
      <div className="space-y-4">
        {[appTier, stateTier, netTier].map((tier, ti) => (
          <div
            key={tier.id}
            className="border-2 border-dashed border-ca-ink/35 bg-ca-surface/60 p-3.5"
          >
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <span className="ca-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ca-ink/75">
                {tier.name}
              </span>
              <span className="ca-mono rounded-sm border border-ca-ink/30 bg-ca-chrome px-2 py-0.5 text-[9px] font-bold uppercase text-ca-ink">
                {tier.badge}
              </span>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-3">
              {tier.nodes.map((n, ni) => (
                <FlowCard key={n.id} node={n} delay={ti * 0.08 + ni * 0.04} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BeforeAfterSplitLayout({ spec }: { spec: ArchitectureSpec }) {
  const before = [
    { label: "Legacy React 15", detail: "Tightly coupled UI & logic" },
    { label: "Ad-hoc Error States", detail: "Inconsistent failure UX" },
    { label: "Long Tx Tables", detail: "Over-fetching & low visibility" },
  ];
  const after = spec.tiers.flatMap((t) => t.nodes).slice(1, 5);
  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,0.85fr)_auto_minmax(0,1.45fr)] lg:items-stretch">
        {/* Before */}
        <div className="border-2 border-ca-ink bg-ca-pink-soft/50 p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="ca-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ca-ink">
              Before · Legacy
            </span>
            <span className="ca-mono rounded-sm border border-ca-ink bg-ca-orange px-2 py-0.5 text-[9px] font-bold uppercase text-[#0e0e11]">
              React 15
            </span>
          </div>
          <div className="space-y-2.5">
            {before.map((b) => (
              <div key={b.label} className="border-2 border-ca-ink/60 bg-ca-surface p-3 text-left">
                <p className="ca-mono text-xs font-bold uppercase text-ca-ink">{b.label}</p>
                <p className="mt-0.5 font-sans text-xs text-ca-ink/70">{b.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Arrow */}
        <div className="flex items-center justify-center" aria-hidden="true">
          <span className="ca-mono inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-ca-ink bg-ca-yellow text-base font-bold text-[#0e0e11] max-lg:rotate-90">
            →
          </span>
        </div>

        {/* After */}
        <div className="border-2 border-ca-ink bg-ca-mint/40 p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="ca-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ca-ink">
              After · Controlled Modernization
            </span>
            <span className="ca-mono rounded-sm border border-ca-ink bg-ca-green px-2 py-0.5 text-[9px] font-bold uppercase text-[#0e0e11]">
              Next.js
            </span>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {after.map((n, i) => (
              <FlowCard key={n.id} node={n} delay={i * 0.06} />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Ops Layer */}
      <div className="grid gap-3 sm:grid-cols-3">
        {spec.tiers[2].nodes.map((n, i) => (
          <FlowCard key={n.id} node={n} delay={0.18 + i * 0.05} />
        ))}
      </div>
    </div>
  );
}

function RingChart({
  label,
  value,
  percent,
  caption,
  color,
}: {
  label: string;
  value: string;
  percent: number;
  caption: string;
  color: string;
}) {
  const reduce = useReducedMotion();
  const r = 42;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - percent / 100);
  return (
    <div className="flex items-center gap-4 border-2 border-ca-ink bg-white p-4">
      <div className="relative h-24 w-24 shrink-0">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
          <circle cx="50" cy="50" r={r} fill="none" stroke="var(--ca-chrome)" strokeWidth="10" />
          <motion.circle
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circ}
            initial={reduce ? { strokeDashoffset: offset } : { strokeDashoffset: circ }}
            whileInView={{ strokeDashoffset: offset }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="ca-display text-xl font-extrabold leading-none text-ca-ink">
            {value}
          </span>
        </div>
      </div>
      <div className="min-w-0 text-left">
        <p className="ca-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ca-ink/65">
          {label}
        </p>
        <p className="mt-1 font-sans text-sm font-medium leading-snug text-ca-ink">
          {caption}
        </p>
      </div>
    </div>
  );
}

export default function ArchitectureBoard({ id }: { id: string }) {
  const spec = ARCHITECTURE_BY_ID[id];
  const reduce = useReducedMotion();
  if (!spec) return null;

  return (
    <div className="w-full p-4 sm:p-6 lg:p-8">
      {/* Header Bar */}
      <div className="mb-6 flex flex-col justify-between gap-4 border-b-2 border-ca-ink/15 pb-5 lg:flex-row lg:items-center">
        <div className="text-left">
          <div className="inline-flex items-center gap-2 rounded-full border-2 border-ca-ink bg-ca-yellow-soft px-3 py-1">
            <span className="ca-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ca-ink">
              {spec.envLabel}
            </span>
          </div>
          <h2 className="mt-3 font-sans text-xl font-semibold tracking-tight text-ca-ink sm:text-2xl">
            {spec.title} — System Blueprint
          </h2>
          <p className="mt-1 max-w-2xl font-sans text-xs leading-relaxed text-ca-ink/70 sm:text-sm">
            {spec.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {spec.uxStates.slice(0, 4).map((st) => (
            <span
              key={st.label}
              className="ca-mono inline-flex items-center gap-1.5 rounded-full border border-ca-ink/35 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-ca-ink"
              style={{ backgroundColor: TONE_STYLES[st.tone].soft }}
            >
              <span
                className="h-2 w-2 rounded-full border border-ca-ink"
                style={{ backgroundColor: TONE_STYLES[st.tone].bg }}
                aria-hidden="true"
              />
              {st.label}
            </span>
          ))}
        </div>
      </div>

      {/* Distinct Layout per Case Study */}
      {id === "template-management" && <HorizontalPipeline spec={spec} />}
      {id === "ai-powered-saas" && <HubSpokeLayout spec={spec} />}
      {id === "fintech-customer-platform" && <SwimlaneJourneyLayout spec={spec} />}
      {id === "fintech-modernization" && <BeforeAfterSplitLayout spec={spec} />}

      {/* Bottom Data Visuals: Ring + Focus Bars */}
      <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(280px,0.75fr)_minmax(0,1.25fr)]">
        <RingChart {...spec.ring} />
        <div className="border-2 border-ca-ink bg-white p-4">
          <div className="mb-3 flex items-center justify-between">
            <p className="ca-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ca-ink/65">
              Architecture Focus
            </p>
            <span className="ca-mono text-[10px] font-bold text-ca-ink/50">0–100%</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {spec.bars.map((bar, bi) => (
              <div key={bar.label} className="text-left">
                <div className="mb-1 flex items-baseline justify-between gap-2">
                  <span className="ca-mono text-[11px] font-bold uppercase tracking-[0.06em] text-ca-ink">
                    {bar.label}
                  </span>
                  <span className="ca-mono text-[11px] font-bold text-ca-ink/70">
                    {bar.value}%
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full border border-ca-ink bg-ca-chrome/60">
                  <motion.div
                    initial={reduce ? { width: `${bar.value}%` } : { width: 0 }}
                    whileInView={{ width: `${bar.value}%` }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.8, delay: bi * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: bar.color }}
                  />
                </div>
                <p className="mt-0.5 font-sans text-[11px] text-ca-ink/65">{bar.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row: Pinned Handwritten Sticky Notes */}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {spec.stickies.map((note, idx) => (
          <motion.div
            key={note.tag}
            initial={reduce ? false : { opacity: 0, y: 18, rotate: note.rotate * 1.5 }}
            whileInView={{ opacity: 1, y: 0, rotate: note.rotate }}
            whileHover={reduce ? undefined : { rotate: 0, y: -4 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: "spring", stiffness: 220, damping: 20, delay: idx * 0.06 }}
            className="relative border-2 border-ca-ink p-4 pt-5 text-left text-ca-ink"
            style={{ backgroundColor: note.bg }}
          >
            <Tape
              color="rgba(255,255,255,0.72)"
              className="absolute -top-3 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-2"
            />
            <span className="ca-mono text-[10px] font-bold uppercase tracking-[0.18em] opacity-75">
              ★ {note.tag}
            </span>
            <p className="ca-hand mt-2 text-2xl leading-[1.15]">{note.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
