import { IconDiamond, IconGrid, IconHome, IconUser, type Icon } from "@/utilities/Icons";
export const NAV: { href: string; label: string; Icon: Icon }[] = [
  { href: "/", label: "Home", Icon: IconHome },
  { href: "/about", label: "About", Icon: IconUser },
  { href: "/case-studies", label: "Case Study", Icon: IconGrid },
  { href: "/playground", label: "Playground", Icon: IconDiamond },
];
export const isActive = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));
