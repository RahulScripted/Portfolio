import type { ReactNode } from "react";
type IconProps = { className?: string };
export type Icon = (props: IconProps) => ReactNode;
const icon = (body: ReactNode): Icon =>
  function SvgIcon({ className = "h-4 w-4" }: IconProps) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        {body}
      </svg>
    );
  };
export const IconStar = icon(<path fill="currentColor" d="m12 2 2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.2l7.1-.6z" />);
export const IconHome = icon(<path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M3 10.5 12 3l9 7.5M5 9.5V20h4m6 0h4V9.5M9 20v-6h6v6" />);
export const IconUser = icon(<path fill="currentColor" d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm0 2c-4.4 0-8 2.2-8 5v2h16v-2c0-2.8-3.6-5-8-5Z" />);
export const IconGrid = icon(<path fill="currentColor" d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z" />);
export const IconDiamond = icon(<path fill="currentColor" d="m12 1.5 10.5 10.5L12 22.5 1.5 12z" />);
export const IconHeart = icon(<path fill="currentColor" d="M12 21s-8-5.4-8-11a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.6-8 11-8 11Z" />);
export const IconLinkedin = icon(<path fill="currentColor" fillRule="evenodd" d="M20 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1ZM8.34 18.34H5.67V9.75h2.67zM7 8.58a1.55 1.55 0 1 1 0-3.1 1.55 1.55 0 0 1 0 3.1Zm11.34 9.76h-2.67v-4.18c0-1 0-2.28-1.39-2.28s-1.6 1.08-1.6 2.2v4.26H10V9.75h2.56v1.17h.04a2.8 2.8 0 0 1 2.52-1.38c2.7 0 3.2 1.78 3.2 4.09z" />);
export const IconGithub = icon(<path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />);
export const IconMail = icon(<path fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" d="M3 5h18v14H3zM3 6l9 7 9-7" />);
export const IconBolt = icon(<path fill="#f7c948" stroke="#191510" strokeWidth="1.5" strokeLinejoin="round" d="M13 2 4 14h7l-1 8 9-12h-7z" />);
export const IconArrowUR = icon(<path fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" d="M7 17 17 7M8 7h9v9" />);
