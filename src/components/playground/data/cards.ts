import type { StaticImageData } from "next/image";
import imagify from "@/asset/projects/imagify.webp";
import quready from "@/asset/projects/quready.webp";
import sortlab from "@/asset/projects/sortlab.webp";
import { PHOTOS } from "@/lib/photos";
export type PinCard = { src: StaticImageData; alt: string; caption?: string; wide?: boolean; x: number; y: number; w: number; r: number; t: [string, string] };
// Offsets are from the board's centre (board is 2200×1200).
export const CARDS: PinCard[] = [
  { src: imagify, alt: "Imagify, an AI image generation app", caption: "Imagify", wide: true, x: -720, y: -300, w: 420, r: -5, t: ["var(--ca-yellow-soft)", "var(--ca-yellow-soft)"] },
  { src: PHOTOS.portrait.src, alt: PHOTOS.portrait.alt, x: -210, y: -120, w: 240, r: 3, t: ["#b0bfe8", "#b0bfe8"] },
  { src: quready, alt: "Quready, a DSA interview prep site", caption: "Quready", wide: true, x: 190, y: -330, w: 420, r: -3, t: ["var(--ca-mint)", "var(--ca-mint)"] },
  { src: sortlab, alt: "SortLab, a sorting algorithm visualiser", caption: "SortLab", wide: true, x: -560, y: 190, w: 400, r: 4, t: ["var(--ca-pink-soft)", "var(--ca-yellow-soft)"] },
  { src: PHOTOS.outdoors.src, alt: PHOTOS.outdoors.alt, x: 260, y: 150, w: 260, r: -6, t: ["var(--ca-mint)", "#b0bfe8"] },
];
export const ZOOM = { min: 0.5, max: 1.6, step: 0.2 };
export const clampZoom = (z: number) => Math.min(ZOOM.max, Math.max(ZOOM.min, +z.toFixed(2)));
