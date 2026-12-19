"use client";

import { Skeleton } from "@/components/ui/gooseui-skeleton";
import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

export interface SocialProfile {

  username?: string;

  name?: string;

  avatar?: string;

  headline?: string;

  location?: string;
  links?: { github?: string; linkedin?: string };
}

interface SocialPreviewItem {
  id: string;
  label: string;
  href: string;
  icon: React.ReactNode;
  card: React.ReactNode;
}

export interface SocialPreviewDockProps {
  profile?: SocialProfile;

  email?: string;

  live?: boolean;

  bannerColors?: string[];
  className?: string;
}

const SPRING_MOVE = { type: "spring" as const, stiffness: 620, damping: 46, mass: 0.8 };
const SPRING_SIZE = { type: "spring" as const, stiffness: 700, damping: 54, mass: 0.8 };
const FADE = { duration: 0.16, ease: [0.22, 1, 0.36, 1] as const };

const MARGIN = 12;

const EMPTY_YEAR = 364;

const DEFAULT_BANNER_COLORS = ["#2a2620", "#3a332a", "#8a3428", "#a6382c"];

interface ContributionsResponse {
  total?: { lastYear?: number };
  contributions?: ContributionDay[];
}
interface GithubLive {
  total?: number;
  days?: ContributionDay[];
  failed?: boolean;
}
const CONTRIBUTIONS_API = "https://github-contributions-api.jogruber.de/v4";

function useGithubLive(username: string, enabled: boolean): GithubLive {
  const [live, setLive] = React.useState<GithubLive>({});
  React.useEffect(() => {
    if (!enabled || !username) return;
    let alive = true;
    fetch(`${CONTRIBUTIONS_API}/${encodeURIComponent(username)}?y=last`)
      .then((r) => (r.ok ? (r.json() as Promise<ContributionsResponse>) : Promise.reject(r.status)))
      .then((graph) => alive && setLive({ total: graph?.total?.lastYear, days: graph?.contributions }))

      .catch(() => alive && setLive({ failed: true }));
    return () => {
      alive = false;
    };
  }, [username, enabled]);
  return live;
}

const GithubMark = () => (
  <svg viewBox="0 0 256 250" fill="currentColor" aria-hidden="true">
    <path d="M128.001 0C57.317 0 0 57.307 0 128.001c0 56.554 36.676 104.535 87.535 121.46c6.397 1.185 8.746-2.777 8.746-6.158c0-3.052-.12-13.135-.174-23.830c-35.61 7.742-43.124-15.103-43.124-15.103c-5.823-14.795-14.213-18.73-14.213-18.73c-11.613-7.944.876-7.78.876-7.78c12.853.902 19.621 13.19 19.621 13.19c11.417 19.568 29.945 13.911 37.249 10.64c1.149-8.272 4.466-13.92 8.127-17.116c-28.431-3.236-58.318-14.212-58.318-63.258c0-13.975 5-25.394 13.188-34.358c-1.329-3.224-5.710-16.242 1.240-33.874c0 0 10.749-3.440 35.210 13.121c10.210-2.836 21.160-4.258 32.038-4.307c10.878.049 21.837 1.470 32.066 4.307c24.431-16.560 35.165-13.120 35.165-13.120c6.967 17.630 2.584 30.650 1.255 33.873c8.207 8.964 13.173 20.383 13.173 34.358c0 49.163-29.944 59.988-58.447 63.157c4.591 3.972 8.682 11.762 8.682 23.704c0 17.126-.148 30.910-.148 35.126c0 3.407 2.304 7.398 8.792 6.140C219.370 232.500 256 184.537 256 128.002C256 57.307 198.691 0 128.001 0" />
  </svg>
);

const LinkedinMark = () => (
  <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
    <path d="M218.123 218.127h-37.931v-59.403c0-14.165-.253-32.4-19.728-32.4c-19.756 0-22.779 15.434-22.779 31.369v60.43h-37.93V95.967h36.413v16.694h.51a39.91 39.91 0 0 1 35.928-19.733c38.445 0 45.533 25.288 45.533 58.186zM56.955 79.27c-12.157.002-22.014-9.852-22.016-22.009s9.851-22.014 22.008-22.016c12.157-.003 22.014 9.851 22.016 22.008A22.013 22.013 0 0 1 56.955 79.27m18.966 138.858H37.95V95.967h37.97zM237.033.018H18.89C8.58-.098.125 8.161-.001 18.471v219.053c.122 10.315 8.576 18.582 18.89 18.474h218.144c10.336.128 18.823-8.139 18.966-18.474V18.454c-.147-10.33-8.635-18.588-18.966-18.453" />
  </svg>
);

const CARD = "max-w-[calc(100vw-1.5rem)]";

const LEVEL_TINT = ["bg-[#332e26]", "bg-[#5a2a22]", "bg-[#8a3428]", "bg-[#c0392b]", "bg-[#ef6e5f]"];

function formatDay(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

interface HeatmapTip {
  x: number;
  y: number;
  text: string;
}
const TIP_HALF = 100;

function ContributionHeatmap({ days, label }: { days: ContributionDay[]; label: string }) {
  const [tip, setTip] = React.useState<HeatmapTip | null>(null);
  const gridRef = React.useRef<HTMLDivElement>(null);

  const trackTip = (e: React.MouseEvent<HTMLDivElement>) => {
    const cell = (e.target as HTMLElement).closest<HTMLElement>("[data-day]");
    const day = cell && days[Number(cell.dataset.day)];
    if (!cell || !day?.date) return setTip(null);
    setTip({
      x: cell.offsetLeft + cell.offsetWidth / 2,
      y: cell.offsetTop,
      text: `${day.count} contribution${day.count === 1 ? "" : "s"} on ${formatDay(day.date)}`,
    });
  };

  return (
    <div className="relative mt-3">
      <div
        ref={gridRef}
        role="img"
        aria-label={label}
        className="grid grid-flow-col grid-rows-7 gap-[2px]"
        onMouseMove={trackTip}
        onMouseLeave={() => setTip(null)}
      >
        {days.map((day, i) => (
          <span
            key={day.date || i}
            data-day={i}
            aria-hidden="true"
            className={cn("size-[5px] rounded-[1px]", LEVEL_TINT[day.level] ?? LEVEL_TINT[0])}
          />
        ))}
      </div>
      {tip && (
        <div
          role="tooltip"
          style={{

            left: Math.min(Math.max(tip.x, TIP_HALF), (gridRef.current?.offsetWidth ?? 0) - TIP_HALF),
            top: tip.y,
          }}
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+6px)] whitespace-nowrap rounded-md bg-primary px-2 py-1 text-[11px] font-medium leading-none text-primary-foreground shadow-md"
        >
          {tip.text}
        </div>
      )}
    </div>
  );
}

function GithubCard({ profile, live, pending }: { profile: SocialProfile; live: GithubLive; pending: boolean }) {
  const days = React.useMemo<ContributionDay[]>(
    () =>
      live.days?.length
        ? live.days
        : Array.from({ length: EMPTY_YEAR }, () => ({ date: "", count: 0, level: 0 })),
    [live.days],
  );
  const caption =
    live.total === undefined
      ? "Contributions in the last year"
      : `${live.total.toLocaleString()} contributions in the last year`;

  return (
    <div className={cn(CARD, "skeleton-on-dark w-[420px] p-4")}>
      <div className="flex items-center gap-3">
        {profile.avatar && <img src={profile.avatar} alt="" className="size-9 shrink-0 rounded-full object-cover" />}
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{profile.username}</p>
          {pending ? (
            <Skeleton aria-hidden="true" className="mt-1 h-3 w-48 rounded" />
          ) : (
            <p className="truncate text-xs text-muted-foreground">{caption}</p>
          )}
        </div>
      </div>
      {pending ? (
        <Skeleton role="status" aria-label="Loading contributions" className="mt-3 h-[92px] rounded-md" />
      ) : (
        <ContributionHeatmap days={days} label={caption} />
      )}
    </div>
  );
}

const VERTEX_SHADER = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

const FRAGMENT_SHADER = `
precision mediump float;
uniform vec2 u_res;
uniform float u_t;
uniform vec3 u_colors[4];
void main() {
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 p = uv;
  p += 0.18 * vec2(sin(uv.y * 4.0 + u_t * 0.6), cos(uv.x * 4.0 + u_t * 0.5));
  p += 0.10 * vec2(sin(uv.y * 8.0 - u_t * 0.4), cos(uv.x * 7.0 + u_t * 0.45));
  vec3 sum = vec3(0.0);
  float weight = 0.0;
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    vec2 anchor = vec2(
      0.5 + 0.42 * sin(u_t * (0.23 + 0.05 * fi) + fi * 1.7),
      0.5 + 0.42 * cos(u_t * (0.19 + 0.06 * fi) + fi * 2.3)
    );
    float w = 1.0 / (pow(distance(p, anchor), 2.6) + 0.015);
    sum += u_colors[i] * w;
    weight += w;
  }
  gl_FragColor = vec4(sum / weight, 1.0);
}
`;

function useShaderColors(colors: string[]): number[][] {
  const [rgb, setRgb] = React.useState<number[][]>([]);
  const key = colors.join("|");
  React.useEffect(() => {
    const ctx = document.createElement("canvas").getContext("2d");
    if (!ctx) return;
    const styles = getComputedStyle(document.documentElement);
    setRgb(
      key.split("|").map((color) => {
        const raw = color.startsWith("--") ? styles.getPropertyValue(color).trim() : color;
        ctx.fillStyle = "#888888";
        ctx.fillStyle = raw || "#888888";
        const hex = String(ctx.fillStyle);
        if (hex[0] !== "#" || hex.length !== 7) return [0.53, 0.53, 0.53];
        return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
      }),
    );
  }, [key]);
  return rgb;
}

function compile(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
}

function MeshGradient({ colors, speed = 0.35, className }: { colors: string[]; speed?: number; className?: string }) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const rgb = useShaderColors(colors);
  const key = rgb.map((c) => c.join(",")).join(";");

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !rgb.length) return;
    const gl = canvas.getContext("webgl", { antialias: false, depth: false });
    if (!gl) return;
    const vs = compile(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    const program = vs && fs ? gl.createProgram() : null;
    if (!vs || !fs || !program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const attribute = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(attribute);
    gl.vertexAttribPointer(attribute, 2, gl.FLOAT, false, 0, 0);

    const palette = Array.from({ length: 4 }, (_, i) => rgb[i % rgb.length]);
    gl.uniform3fv(gl.getUniformLocation(program, "u_colors"), new Float32Array(palette.flat()));
    const uRes = gl.getUniformLocation(program, "u_res");
    const uTime = gl.getUniformLocation(program, "u_t");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let frame = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };
    const draw = (now: number) => {
      resize();
      gl.uniform1f(uTime, still ? 0 : ((now - start) / 1000) * speed);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!still) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buffer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, speed]);

  return <canvas ref={canvasRef} aria-hidden="true" className={cn("block h-full w-full rounded-[inherit]", className)} />;
}

function Banner({ colors, className }: { colors: string[]; className?: string }) {
  return (
    <div className={cn("relative overflow-hidden rounded-t-2xl bg-gradient-to-br from-[#2a2620] via-[#5a2a22] to-stamp", className)}>
      <MeshGradient colors={colors} className="absolute inset-0" />
    </div>
  );
}

function LinkedinCard({ profile, colors }: { profile: SocialProfile; colors: string[] }) {
  return (
    <div className={cn(CARD, "w-[300px]")}>
      <Banner colors={colors} className="h-14" />
      <div className="px-4 pb-4">

        <img
          src={profile.avatar}
          alt=""
          className="relative z-10 -mt-7 size-14 rounded-full border-4 border-card object-cover"
        />
        <p className="mt-2 text-sm font-medium">{profile.name}</p>
        <div className="mt-2 flex items-end justify-between gap-3">
          <p className="text-xs leading-relaxed text-muted-foreground">
            {profile.headline}
            {profile.headline && profile.location && <br />}
            {profile.location}
          </p>
          {profile.links?.linkedin && (
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={-1}
              className="shrink-0 rounded-full bg-primary px-4 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Connect
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  React.useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 3000);
    } catch {

      window.location.assign(`mailto:${email}`);
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      data-copied={copied ? "" : undefined}
      className="group relative flex items-center justify-center rounded-2xl bg-foreground px-4 py-2 text-sm font-medium text-[var(--background)] outline-none transition-transform focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-95"
    >

      <span className="transition-all duration-500 group-data-[copied]:opacity-0 group-data-[copied]:blur-[2px]">
        Copy my email
      </span>
      <span
        aria-hidden="true"
        className="absolute opacity-0 blur-[2px] transition-all duration-500 group-data-[copied]:opacity-100 group-data-[copied]:blur-none"
      >
        E-mail copied!
      </span>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? `${email} copied to clipboard` : ""}
      </span>
    </button>
  );
}

const useIsoLayoutEffect = typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

function offsetLeftWithin(el: HTMLElement | null, ancestor: HTMLElement | null): number {
  let x = 0;
  let node: HTMLElement | null = el;
  while (node && node !== ancestor) {
    x += node.offsetLeft;
    node = node.offsetParent as HTMLElement | null;
  }
  return x;
}

export function SocialPreviewDock({
  profile = {},
  email,
  live = true,
  bannerColors = DEFAULT_BANNER_COLORS,
  className,
}: SocialPreviewDockProps) {
  const github = useGithubLive(profile.username ?? "", live && !!profile.username);

  const links = React.useMemo<SocialPreviewItem[]>(() => {
    const { github: gh, linkedin } = profile.links ?? {};
    return [
      gh && { id: "github", label: "GitHub", href: gh, icon: <GithubMark />, card: <GithubCard profile={profile} live={github} pending={live && !!profile.username && !github.days && !github.failed} /> },
      linkedin && {
        id: "linkedin",
        label: "LinkedIn",
        href: linkedin,
        icon: <LinkedinMark />,
        card: <LinkedinCard profile={profile} colors={bannerColors} />,
      },
    ].filter(Boolean) as SocialPreviewItem[];
  }, [profile, github, bannerColors]);

  const wrapperRef = React.useRef<HTMLDivElement>(null);
  const panelRef = React.useRef<HTMLDivElement>(null);
  const btnRefs = React.useRef<(HTMLAnchorElement | null)[]>([]);
  const [active, setActive] = React.useState<{ index: number; id: string } | null>(null);
  const [box, setBox] = React.useState({ x: 0, width: 0, height: 0 });

  const openRef = React.useRef(false);
  const appearing = !openRef.current;

  useIsoLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    if (!active || !wrapper) return;
    const card = panelRef.current?.querySelector<HTMLElement>(`[data-card="${active.id}"]`);
    const btn = btnRefs.current[active.index];
    if (!card || !btn) return;
    const width = card.offsetWidth;
    const height = card.offsetHeight;

    const originLeft = wrapper.getBoundingClientRect().left;
    const centered = offsetLeftWithin(btn, wrapper) + btn.offsetWidth / 2 - width / 2;

    const viewport = document.documentElement.clientWidth;
    const x = Math.max(MARGIN - originLeft, Math.min(centered, viewport - MARGIN - width - originLeft));
    setBox({ x, width, height });
    openRef.current = true;
  }, [active, github]);

  const hide = React.useCallback(() => {
    openRef.current = false;
    setActive(null);
  }, []);

  const visible = active !== null && box.width > 0;

  return (
    <div
      ref={wrapperRef}
      onMouseLeave={hide}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) hide();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") hide();
      }}
      className={cn("relative inline-flex items-center", className)}
    >

      <div
        style={{ pointerEvents: visible ? "auto" : "none" }}
        className="absolute bottom-full left-0 z-20 pb-3 [filter:drop-shadow(0_12px_24px_rgb(0_0_0/0.14))_drop-shadow(0_2px_6px_rgb(0_0_0/0.08))]"
      >
        <motion.div
          ref={panelRef}
          initial={false}
          animate={{ x: box.x, width: box.width, height: box.height, opacity: visible ? 1 : 0 }}
          transition={{
            opacity: FADE,
            x: appearing ? { duration: 0 } : SPRING_MOVE,
            width: appearing ? { duration: 0 } : SPRING_SIZE,
            height: appearing ? { duration: 0 } : SPRING_SIZE,
          }}
          style={{ willChange: "transform, width, height, opacity" }}
          className="relative overflow-hidden rounded-2xl border border-border bg-card text-card-foreground"
        >
          <AnimatePresence initial={false}>
            {active && (
              <motion.div
                key={active.id}
                data-card={active.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={FADE}
                className="absolute left-0 top-0"
              >
                {links[active.index]?.card}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      <div className="relative z-10 flex items-center gap-2">
        {email && <CopyEmailButton email={email} />}
        {links.map((item, i) => (
          <a
            key={item.id}
            ref={(el) => {
              btnRefs.current[i] = el;
            }}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            onMouseEnter={() => setActive({ index: i, id: item.id })}
            onFocus={() => setActive({ index: i, id: item.id })}
            className="rounded-md p-2 text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring [&>svg]:size-6"
          >
            {item.icon}
          </a>
        ))}
      </div>
    </div>
  );
}

export default SocialPreviewDock;
