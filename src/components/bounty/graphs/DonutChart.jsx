import { useState, useRef, useEffect, useMemo } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Sector } from "recharts";

const COLORS = { Easy: "#6B8F5E", Medium: "#C4922A", Hard: "#8B0000" };
const INNER = 56;
const OUTER = 78;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

function SegmentSector(props) {
  return (
    <g className="donut-seg" data-seg={props.payload?.name} style={{ transformOrigin: `${props.cx}px ${props.cy}px` }}>
      <Sector {...props} />
    </g>
  );
}

export default function DonutChart({ easy = 0, medium = 0, hard = 0, activeSegment: controlledActive, onActiveChange }) {
  const [internalActive, setInternalActive] = useState(null);
  const isControlled = controlledActive !== undefined;
  const activeSegment = isControlled ? controlledActive : internalActive;

  const handlers = useRef({});
  handlers.current = {
    set: (seg) => (isControlled ? onActiveChange?.(seg) : setInternalActive(seg)),
    active: activeSegment,
  };

  const isMobile = useRef(false);
  useEffect(() => {
    const mq = window.matchMedia("(hover: none)");
    isMobile.current = mq.matches;
    const handler = (e) => (isMobile.current = e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const data = useMemo(
    () =>
      [
        { name: "Easy", value: easy },
        { name: "Medium", value: medium },
        { name: "Hard", value: hard },
      ].filter((d) => d.value > 0),
    [easy, medium, hard],
  );
  const total = easy + medium + hard;

  const chart = useMemo(
    () => (
      <ResponsiveContainer width="100%" height="100%" style={{ outline: "none" }}>
        <PieChart style={{ outline: "none" }}>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={INNER}
            outerRadius={OUTER}
            paddingAngle={3}
            cornerRadius={6}
            startAngle={90}
            endAngle={-270}
            isAnimationActive
            animationBegin={100}
            animationDuration={900}
            dataKey="value"
            strokeWidth={0}
            style={{ outline: "none", cursor: "pointer" }}
            onMouseEnter={(entry) => !isMobile.current && handlers.current.set({ name: entry.name, value: entry.value })}
            onClick={(entry) => {
              const { active, set } = handlers.current;
              set(active?.name === entry.name ? null : { name: entry.name, value: entry.value });
            }}
            tabIndex={-1}
            shape={SegmentSector}
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={COLORS[entry.name]} style={{ outline: "none", cursor: "pointer" }} tabIndex={-1} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    ),
    [data],
  );

  return (
    <div
      data-active={activeSegment?.name}
      onMouseLeave={() => !isMobile.current && handlers.current.set(null)}
      className="donut-chart relative w-full [&_path]:cursor-pointer"
      style={{ height: 200, outline: "none" }}
    >
      {chart}
      <div
        key={activeSegment?.name ?? "total"}
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
        style={{ animation: `donut-readout 300ms ${EASE} both` }}
      >
        {activeSegment ? (
          <>
            <span className="font-display text-2xl font-bold leading-none" style={{ color: COLORS[activeSegment.name] }}>
              {activeSegment.value}
            </span>
            <span className="font-gothic text-[9px] uppercase tracking-[0.1em] mt-0.5" style={{ color: COLORS[activeSegment.name] }}>
              {activeSegment.name}
            </span>
          </>
        ) : (
          <>
            <span className="font-display text-2xl font-bold text-ink leading-none">{total}</span>
            <span className="font-gothic text-[9px] uppercase tracking-[0.1em] text-ink-soft mt-0.5">solved</span>
          </>
        )}
      </div>
    </div>
  );
}
