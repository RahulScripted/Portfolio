import ScrollLink from "@components/scroll-link";
import RollText from "@components/shared/RollText";

export default function NavLink({ to, label }) {
  return (
    <ScrollLink
      to={to}
      className="group/roll inline-flex h-9 items-center rounded-md px-2.5 font-gothic text-[11px] font-bold uppercase tracking-[0.1em] text-ink transition-colors duration-150 hover:bg-ink/5"
    >
      <RollText>{label}</RollText>
    </ScrollLink>
  );
}
