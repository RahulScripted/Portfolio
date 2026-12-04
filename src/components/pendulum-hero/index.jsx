import { useRef, useState } from "react";
import { geo } from "./lib/geometry";
import { BONE, INK } from "./lib/constants";
import { lines } from "./lib/lines";
import { createLive, createRefs } from "./lib/state";
import { css } from "./lib/styles";
import { ANSWERS, QUESTIONS } from "./data/headlines";
import { ICONS } from "./data/icons";
import usePendulumLayout from "./hooks/usePendulumLayout";
import usePendulumLoop from "./hooks/usePendulumLoop";
import useCharmDrag from "./hooks/useCharmDrag";
import HeroFace from "./components/HeroFace";
import Rope from "./components/Rope";
import Charm from "./components/Charm";

export default function PendulumHero({
  height = "clamp(440px, 68svh, 640px)",
  questions = QUESTIONS,
  answers = ANSWERS,
  tagline = "Software Engineer at Mintifi. React, React Native and Next.js, from first screen to production.",
  ctaLabel = "See my work",
  ctaTo = "work",
  autoplay = true,
  className = "",
}) {
  const rootRef = useRef(null);
  const refsBox = useRef(null);
  if (!refsBox.current) refsBox.current = createRefs();
  const refs = refsBox.current;

  const liveBox = useRef(null);
  if (!liveBox.current) liveBox.current = createLive({ autoplay, nq: questions.length, na: answers.length });
  const live = liveBox;
  live.current.autoplay = autoplay;
  live.current.nq = questions.length;
  live.current.na = answers.length;

  const [faces, setFaces] = useState({ L: 0, R: 0 });
  const { fit, size } = usePendulumLayout({ rootRef, live, questions, answers });
  usePendulumLoop({ rootRef, live, refs, setFaces });
  const handlers = useCharmDrag({ rootRef, live });

  const { charm: charmSize } = geo(size.w || 1440, size.h || 900, false);
  const Icon = ICONS[(faces.L + faces.R) % ICONS.length];
  const face = { tagline, ctaLabel, ctaTo, ready: !!fit, faceRef: refs.face };

  return (
    <div
      ref={rootRef}
      className={"pwh-root " + className}
      onPointerMove={handlers.onRootMove}
      style={{ height, background: INK, color: BONE }}
    >
      <style>{css}</style>
      <HeroFace {...face} side="L" index={faces.L} list={questions} fontSize={fit?.q[faces.L % questions.length]} />
      <div ref={refs.shade} className="pwh-shade" style={{ zIndex: 1 }} />
      <HeroFace {...face} side="R" index={faces.R} list={answers} fontSize={fit?.a[faces.R % answers.length]} />
      <Rope refs={refs} />
      <Charm refs={refs} width={charmSize} Icon={Icon} handlers={handlers} />
      <p
        style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)", margin: 0 }}
        aria-live="polite"
      >
        {lines(questions[faces.L % questions.length]).join(" ") + " " + lines(answers[faces.R % answers.length]).join(" ")}
      </p>
    </div>
  );
}
