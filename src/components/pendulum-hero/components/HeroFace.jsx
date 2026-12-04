import { LuArrowRight } from "react-icons/lu";
import ScrollLink from "@components/scroll-link";
import { BONE, INK } from "../lib/constants";
import { lines } from "../lib/lines";

export default function HeroFace({ side, index, list, fontSize, ready, tagline, ctaLabel, ctaTo, faceRef }) {
  const isQuestion = side === "L";
  const idx = index % list.length;
  return (
    <div
      ref={isQuestion ? undefined : faceRef}
      className="pwh-face"
      aria-hidden={isQuestion ? true : undefined}
      style={{ background: isQuestion ? INK : BONE, color: isQuestion ? BONE : INK, zIndex: isQuestion ? 0 : 2 }}
    >
      <div className="pwh-wash" />
      <div className="pwh-eyebrow pwh-fade">
        <span>Available for work</span>
      </div>
      <h1
        className="pwh-head"
        style={{ fontSize: fontSize ? fontSize.toFixed(2) + "px" : "9cqw", visibility: ready ? "visible" : "hidden" }}
      >
        {lines(list[idx]).map((l, i) => (
          <span key={i} className="pwh-line pwh-in" style={{ animationDelay: (0.55 + i * 0.09).toFixed(2) + "s" }}>
            {l}
          </span>
        ))}
      </h1>
      <div className="pwh-foot pwh-fade">
        <p className="pwh-tagline">{tagline}</p>
        <ScrollLink to={ctaTo} className="pwh-cta" tabIndex={isQuestion ? -1 : undefined}>
          {ctaLabel}
          <LuArrowRight aria-hidden="true" />
        </ScrollLink>
      </div>
    </div>
  );
}
