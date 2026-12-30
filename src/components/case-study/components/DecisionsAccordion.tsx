"use client";

import { useId, useState } from "react";

type Decision = {
  question: string;
  answer: string;
};

export default function DecisionsAccordion({ items }: { items: Decision[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <div className="divide-y-2 divide-ca-ink/15 border-y-2 border-ca-ink/20">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;

        return (
          <div key={item.question} className="py-4">
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full cursor-pointer items-center justify-between gap-4 text-left font-semibold text-ca-ink outline-none focus-visible:ring-2 focus-visible:ring-ca-ink focus-visible:ring-offset-2"
            >
              <span>{item.question}</span>
              <span
                aria-hidden="true"
                className={`ca-mono shrink-0 text-lg leading-none text-ca-ink/60 transition-transform duration-300 ease-out ${
                  isOpen ? "rotate-45 text-ca-ink" : ""
                }`}
              >
                +
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="pr-2 pt-2.5 text-ca-ink/80 sm:pr-8">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
