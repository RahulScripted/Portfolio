import { Link } from "react-router-dom";
import { LuArrowUpRight } from "react-icons/lu";
import RollText from "@components/shared/RollText";

export default function ContactButton() {
  return (
    <Link
      to="/book-call"
      className="group/roll inline-flex h-9 items-center gap-2 whitespace-nowrap rounded-md border-2 border-ink bg-ink px-4 font-gothic text-[11px] font-bold uppercase tracking-[0.1em] text-paper transition-colors duration-150 hover:bg-transparent hover:text-ink"
    >
      <RollText>Let's Talk</RollText>
      <RollText>
        <LuArrowUpRight className="size-4" aria-hidden="true" />
      </RollText>
    </Link>
  );
}
