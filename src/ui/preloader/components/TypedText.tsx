import { CHAR_STEP } from "../data/words";
export default function TypedText({ text, start }: { text: string; start: number }) {
  return [...text].map((ch, i) => (
    <span key={i} className="ca-splash-char" style={{ animationDelay: `${(start + i * CHAR_STEP).toFixed(3)}s` }}>
      {ch === " " ? "\u00a0" : ch}
    </span>
  ));
}
