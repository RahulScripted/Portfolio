import Reveal from "@/utilities/Reveal";
import { NOTE_CLIP } from "../data/notes";
type Props = { label: string; value: string; color: string; delay: number };
export default function Note({ label, value, color, delay }: Props) {
  return (
    <Reveal delay={delay} y={-20}>
      <div className="relative min-w-[210px] px-6 py-3.5" style={{ background: color, clipPath: NOTE_CLIP }}>
        <p className="ca-mono text-[11px] font-bold uppercase tracking-[0.18em] text-ca-ink/70">{label}</p>
        <p className="ca-mono mt-0.5 text-[13px] font-bold uppercase tracking-wide">{value}</p>
      </div>
    </Reveal>
  );
}
