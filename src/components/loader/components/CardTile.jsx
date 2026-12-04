import { motion } from "framer-motion";

export default function CardTile({ card, index, total }) {
  const depth = total - 1 - index;
  const Icon = card.icon;
  return (
    <motion.div
      layout
      initial={{ x: -120, y: -10, rotate: -15, opacity: 0, scale: 0.85 }}
      animate={{
        x: depth * -4,
        y: depth * -4,
        rotate: (index % 2 === 0 ? 1 : -1) * (depth * 2),
        scale: 1 - depth * 0.04,
        opacity: 1,
      }}
      exit={{ x: 120, y: 10, rotate: 15, opacity: 0, scale: 0.85 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      style={{ zIndex: index }}
      className={`absolute inset-0 flex flex-col justify-between border-2 border-ink p-3 text-ink shadow-[3px_3px_0_0_rgba(22,20,15,0.35)] ${card.color}`}
    >
      <div className="flex items-center justify-between">
        <span className="bg-ink px-1 py-0.5 text-[9px] font-bold text-paper">{card.code}</span>
        <Icon size={14} className="stroke-[2.25]" />
      </div>
      <div className="my-auto">
        <h4 className="text-sm font-bold uppercase leading-tight text-ink">{card.title}</h4>
      </div>
      <div className="flex items-center justify-between border-t border-ink/60 pt-1 text-[8px] font-bold text-ink">
        <span>RENDERED</span>
        <span className="h-2 w-2 animate-pulse rounded-full bg-ink/70" />
      </div>
    </motion.div>
  );
}
