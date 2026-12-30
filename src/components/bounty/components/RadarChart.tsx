"use client";

import { motion } from "framer-motion";
import {
  RadarChart as ReRadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
  type TooltipContentProps,
} from "recharts";
import { RANKS } from "../data/bounty";
import type { RadarPoint, Rank } from "../types";

type Props = { data: RadarPoint[]; overallLabel?: string; maxValue?: number };
type DotProps = { cx?: number; cy?: number; payload?: RadarPoint; active?: boolean };

function getOverallRank(data: RadarPoint[]): Rank {
  if (!data?.length) return RANKS[RANKS.length - 1];
  const avg = data.reduce((s, d) => s + d.value, 0) / data.length;
  return RANKS.find((r) => avg >= r.min) ?? RANKS[RANKS.length - 1];
}

function getRank(value: number): Rank {
  return RANKS.find((r) => value >= r.min) ?? RANKS[RANKS.length - 1];
}

const RadarTooltip = ({ active, payload }: TooltipContentProps) => {
  if (!active || !payload?.length) return null;
  const { subject, value } = payload[0].payload as RadarPoint;
  const rank = getRank(value);
  return (
    <div
      style={{
        background: "#FDFDFB",
        border: `1px solid ${rank.color}`,
        borderRadius: 4,
        padding: "6px 10px",
        fontFamily: "var(--font-dm-mono), monospace",
        fontSize: 10,
        whiteSpace: "nowrap",
        boxShadow: "0 4px 12px rgba(22,20,15,0.12)",
        display: "flex",
        alignItems: "center",
        gap: 6,
      }}
    >
      <span
        style={{
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: rank.color,
          display: "inline-block",
          flexShrink: 0,
        }}
      />
      <span style={{ color: "#857B69" }}>{subject}</span>
      <span style={{ color: rank.color, fontWeight: 700 }}>{rank.label}</span>
      <span style={{ color: "#D9D0BD" }}>({value})</span>
    </div>
  );
};

const RankDot = (props: DotProps) => {
  const { cx, cy, payload, active } = props;
  if (cx == null || cy == null || !payload) return null;
  const rank = getRank(payload.value);
  return (
    <circle
      cx={cx}
      cy={cy}
      r={active ? 5.5 : 3.5}
      fill={rank.color}
      stroke="#FDFDFB"
      strokeWidth={1.5}
    />
  );
};

export default function RadarChart({ data, overallLabel, maxValue = 100 }: Props) {
  const computed = getOverallRank(data);
  const overall = overallLabel
    ? (RANKS.find((r) => r.label === overallLabel) ?? computed)
    : computed;

  const gradientId = "radar-fill-gradient";
  const glowId = "radar-glow";

  return (
    <motion.div
      className="relative flex-1 flex flex-col"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <motion.div
        className="absolute top-0 left-0 z-10 flex flex-col items-center justify-center py-1.5 px-3"
        initial={{ opacity: 0, y: -4 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
      >
        <span className="font-mono text-4xl font-black leading-none" style={{ color: overall.color }}>
          {overall.label}
        </span>
        <span className="font-mono text-[7px] uppercase tracking-[0.1em] text-ca-gray mt-0.5">Overall</span>
      </motion.div>

      <ResponsiveContainer width="100%" height={400} style={{ outline: "none" }}>
        <ReRadarChart data={data} cx="50%" cy="50%" outerRadius={130} style={{ outline: "none" }} tabIndex={-1}>
          <defs>
            <radialGradient id={gradientId} cx="50%" cy="50%" r="65%">
              <stop offset="0%" stopColor="#FF4D8D" stopOpacity={0.32} />
              <stop offset="100%" stopColor="#FF4D8D" stopOpacity={0.04} />
            </radialGradient>
            <filter id={glowId} x="-40%" y="-40%" width="180%" height="180%">
              <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#FF4D8D" floodOpacity="0.35" />
            </filter>
          </defs>

          <PolarGrid stroke="#ECE3D1" gridType="polygon" />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fontFamily: "var(--font-dm-mono), monospace", fontSize: 9, fill: "#857B69" }}
          />
          <PolarRadiusAxis domain={[0, maxValue]} tick={false} axisLine={false} tickCount={5} />

          <Radar
            name="Skill"
            dataKey="value"
            stroke="#FF4D8D"
            fill={`url(#${gradientId})`}
            fillOpacity={1}
            strokeWidth={1.75}
            dot={<RankDot />}
            activeDot={<RankDot active />}
            style={{ outline: "none", filter: `url(#${glowId})` }}
            isAnimationActive
            animationDuration={700}
            animationEasing="ease-out"
            tabIndex={-1}
          />
          <Tooltip content={RadarTooltip} cursor={false} />
        </ReRadarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}