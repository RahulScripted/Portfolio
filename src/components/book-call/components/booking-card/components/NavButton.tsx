import type { ReactNode } from "react";
import { Icon } from "./Icon";

export function NavButton({
  label,
  disabled,
  expanded,
  onClick,
  children,
}: {
  label: string;
  disabled?: boolean;
  expanded?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-expanded={expanded}
      aria-haspopup={expanded === undefined ? undefined : "dialog"}
      disabled={disabled}
      onClick={onClick}
      className="grid size-10 cursor-pointer place-items-center rounded-[10px] text-foreground transition-[background-color,transform] duration-150 ease-out outline-offset-2 hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring active:scale-[0.96] disabled:cursor-default disabled:text-[color-mix(in_oklab,var(--muted-foreground)_50%,transparent)] disabled:hover:bg-transparent disabled:active:scale-100"
    >
      <Icon>{children}</Icon>
    </button>
  );
}
