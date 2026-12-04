import { LuRefreshCw } from "react-icons/lu";
import CardStack from "./CardStack";

export default function LoaderPanel() {
  return (
    <div className="flex w-80 max-w-full flex-col gap-5 border-2 border-ink bg-paper-bright p-5 text-ink shadow-[6px_6px_0_0_rgba(22,20,15,0.25)]">
      <div className="flex items-center justify-between border-b-2 border-ink pb-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full border border-ink bg-[#D9A89B]" />
          <span className="h-2.5 w-2.5 rounded-full border border-ink bg-[#E2CC91]" />
          <span className="h-2.5 w-2.5 rounded-full border border-ink bg-[#A9C4A0]" />
        </div>
        <span className="bg-ink px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-paper">
          BUILDING UI...
        </span>
      </div>
      <CardStack />
      <div className="flex items-center justify-between border-2 border-ink bg-paper-warm p-2.5 text-xs font-bold text-ink">
        <div className="flex items-center gap-2">
          <LuRefreshCw size={12} className="animate-spin text-ink" />
          <span className="text-[10px] uppercase tracking-wider">RENDER_LOOP</span>
        </div>
        <span className="bg-ink px-1.5 py-0.5 text-[10px] text-paper">LIVE</span>
      </div>
    </div>
  );
}
