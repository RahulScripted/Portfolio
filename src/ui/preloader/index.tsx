import TypedText from "./components/TypedText";
import { FIRST, SECOND } from "./data/words";
const BUBBLE =
  "col-start-1 row-start-1 rounded-2xl rounded-tl-none border-2 border-ca-ink bg-ca-yellow px-4 py-3 text-3xl font-medium leading-[1.1] text-ca-ink sm:text-[2.5rem]";
// Pure CSS animation so it plays before hydration and needs no JS.
export default function Preloader() {
  return (
    <div className="ca-splash ca-grid pointer-events-none fixed inset-0 z-[80] grid place-items-center" role="status" aria-label="Loading">
      <span className={`ca-splash-b1 ${BUBBLE}`} aria-hidden="true">
        <TypedText {...FIRST} />
      </span>
      <span className={`ca-splash-b2 ${BUBBLE}`} aria-hidden="true">
        <TypedText {...SECOND} />
      </span>
    </div>
  );
}
