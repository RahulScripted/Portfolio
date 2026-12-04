import { AnimatePresence } from "framer-motion";
import useCardCycle from "../hooks/useCardCycle";
import CardTile from "./CardTile";

export default function CardStack() {
  const deck = useCardCycle();
  return (
    <div className="relative flex h-44 w-full items-center justify-center overflow-hidden border-2 border-ink bg-paper-deep">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(#16140F 1px, transparent 1px), linear-gradient(90deg, #16140F 1px, transparent 1px)",
          backgroundSize: "12px 12px",
        }}
      />
      <div className="relative flex h-32 w-36 items-center justify-center">
        <AnimatePresence mode="popLayout">
          {deck.map((card, index) => (
            <CardTile key={card.id} card={card} index={index} total={deck.length} />
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
