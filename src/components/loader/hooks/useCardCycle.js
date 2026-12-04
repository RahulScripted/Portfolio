import { useCallback, useEffect, useState } from "react";
import { CARDS, CYCLE_MS } from "../data/cards";

export default function useCardCycle() {
  const [deck, setDeck] = useState(CARDS);

  const cycle = useCallback(() => {
    setDeck((prev) => {
      const [top, ...rest] = prev;
      return [...rest, top];
    });
  }, []);

  useEffect(() => {
    const timer = setInterval(cycle, CYCLE_MS);
    return () => clearInterval(timer);
  }, [cycle]);

  return deck;
}
