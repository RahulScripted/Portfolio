export default function Rope({ refs }) {
  return (
    <svg className="pwh-rope" aria-hidden="true">
      <line ref={refs.ropeSh} stroke="rgba(0,0,0,.14)" strokeWidth={3} strokeLinecap="round" />
      <line ref={refs.rope} stroke="#7d7870" strokeWidth={2} strokeLinecap="round" />
      <line ref={refs.ropeHi} stroke="rgba(255,255,255,.3)" strokeWidth={0.8} strokeLinecap="round" />
    </svg>
  );
}
