import { ZOOM } from "../data/cards";
const BTN = "flex h-11 w-11 items-center justify-center border-2 border-ca-ink bg-ca-surface text-2xl font-bold transition-colors hover:bg-ca-yellow disabled:opacity-40";
export default function ZoomControls({ zoom, onStep }: { zoom: number; onStep: (d: number) => void }) {
  return (
    <div className="absolute bottom-6 right-6 z-20 flex flex-col gap-2">
      <button type="button" onClick={() => onStep(ZOOM.step)} disabled={zoom >= ZOOM.max} aria-label="Zoom in" className={BTN}>+</button>
      <button type="button" onClick={() => onStep(-ZOOM.step)} disabled={zoom <= ZOOM.min} aria-label="Zoom out" className={BTN}>−</button>
    </div>
  );
}
