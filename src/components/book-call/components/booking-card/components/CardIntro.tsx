import type { ReactNode } from "react";
import { Signature } from "@/utilities/Signature";
import { BOOKING_SVG } from "../data/booking-svg";
import { WELL } from "../lib/styles";
import { Icon } from "./Icon";
import { IllosArt } from "./IllosArt";

type CardIntroProps = { uid: string; title: string; description: ReactNode; duration: number };

export function CardIntro({ uid, title, description, duration }: CardIntroProps) {
  return (
    <div className="flex flex-col">
      <div
        className="relative isolate grid place-items-center overflow-hidden rounded-[14px] p-[4%]"
        style={WELL}
      >
        <IllosArt svg={BOOKING_SVG} className="w-full max-w-[440px]" />
      </div>
      <div className="flex flex-col gap-4 px-3 pt-5 pb-3 md:px-4">
        <div className="flex flex-col gap-1.5">
          <h2 id={`${uid}-title`} className="text-lg font-medium tracking-tight text-foreground">
            {title}
          </h2>
          <p className="text-sm leading-relaxed text-pretty text-muted-foreground">{description}</p>
        </div>
        <ul className="flex flex-wrap gap-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2 rounded-full border border-border px-3 py-1">
            <Icon>
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8V12L14 14" />
            </Icon>
            {duration} min
          </li>
          <li className="flex items-center gap-2 rounded-full border border-border px-3 py-1">
            <Icon>
              <path d="M2 11C2 7.70017 2 6.05025 3.02513 5.02513C4.05025 4 5.70017 4 9 4H10C13.2998 4 14.9497 4 15.9749 5.02513C17 6.05025 17 7.70017 17 11V13C17 16.2998 17 17.9497 15.9749 18.9749C14.9497 20 13.2998 20 10 20H9C5.70017 20 4.05025 20 3.02513 18.9749C2 17.9497 2 16.2998 2 13V11Z" />
              <path d="M17 8.90585L17.1259 8.80196C19.2417 7.05623 20.2996 6.18336 21.1498 6.60482C22 7.02628 22 8.42355 22 11.2181V12.7819C22 15.5765 22 16.9737 21.1498 17.3952C20.2996 17.8166 19.2417 16.9438 17.1259 15.198L17 15.0941" />
            </Icon>
            Video call
          </li>
        </ul>
        <div className="mt-2 flex items-center justify-end gap-3 text-foreground">
          <span aria-hidden="true" className="text-2xl leading-none">-</span>
          <Signature className="h-auto w-[240px] max-w-[80%]" />
        </div>
      </div>
    </div>
  );
}
