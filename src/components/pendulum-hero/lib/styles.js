import { BONE, DISPLAY, STAMP } from "./constants";

export const css =
  ".pwh-root{position:relative;width:100%;overflow:hidden;container-type:size;isolation:isolate;--pwh-g:clamp(16px,3.4cqw,48px);font-family:'Space Mono',monospace;-webkit-font-smoothing:antialiased}" +
  ".pwh-face{position:absolute;inset:0;overflow:hidden}" +
  ".pwh-wash{position:absolute;inset:0;pointer-events:none;background:radial-gradient(120% 80% at 50% -12%,rgba(255,255,255,.1),rgba(255,255,255,0) 62%),radial-gradient(90% 60% at 50% 115%,rgba(0,0,0,.14),rgba(0,0,0,0) 70%)}" +
  ".pwh-eyebrow{position:absolute;left:var(--pwh-g);right:var(--pwh-g);top:calc(var(--pwh-g) + 64px);display:flex;justify-content:flex-end;font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;opacity:.75}" +
  ".pwh-head{position:absolute;left:var(--pwh-g);right:var(--pwh-g);top:46%;transform:translateY(-50%);margin:0;text-align:center;white-space:pre-line;font-family:" +
  DISPLAY +
  ";font-weight:900;line-height:.92;letter-spacing:-.01em;pointer-events:none;user-select:none;-webkit-user-select:none}" +
  ".pwh-line{display:block}" +
  ".pwh-foot{position:absolute;left:var(--pwh-g);right:var(--pwh-g);bottom:var(--pwh-g);display:flex;flex-direction:column;align-items:center;gap:16px}" +
  ".pwh-tagline{margin:0;font-size:13px;line-height:1.5;text-align:center;opacity:.8;max-width:44em}" +
  ".pwh-cta{display:inline-flex;align-items:center;gap:10px;height:46px;padding:0 24px;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;line-height:1;text-decoration:none;white-space:nowrap;border:2px solid currentColor;transition:transform .25s cubic-bezier(.2,.9,.25,1)}" +
  ".pwh-cta:hover{transform:translateY(-2px)}" +
  ".pwh-cta svg{width:16px;height:16px;transition:transform .25s}" +
  ".pwh-cta:hover svg{transform:translateX(3px)}" +
  ".pwh-shade{position:absolute;left:0;top:0;width:72px;transform-origin:0 0;pointer-events:none;background:linear-gradient(to left,rgba(0,0,0,.22),rgba(0,0,0,.06) 40%,rgba(0,0,0,0))}" +
  ".pwh-rope{position:absolute;inset:0;width:100%;height:100%;z-index:4;pointer-events:none;overflow:visible}" +
  ".pwh-charmbox{position:absolute;left:0;top:0;z-index:5;filter:drop-shadow(9px 14px 9px rgba(0,0,0,.34)) drop-shadow(2px 3px 2px rgba(0,0,0,.24))}" +
  ".pwh-charm{position:relative;display:block;padding:0;margin:0;border:0;background:transparent;cursor:grab;touch-action:none;transform-origin:50% 1%;-webkit-tap-highlight-color:transparent;color:" +
  BONE +
  "}" +
  ".pwh-charm:active{cursor:grabbing}" +
  ".pwh-ring{position:absolute;left:50%;top:0;width:22%;transform:translateX(-50%);overflow:visible;color:#8a8478}" +
  ".pwh-tile{position:absolute;left:0;right:0;top:19%;bottom:0;display:flex;align-items:center;justify-content:center;border-radius:18%;border:2px solid " +
  BONE +
  ";background:" +
  STAMP +
  ";box-sizing:border-box}" +
  ".pwh-root a:focus-visible,.pwh-root button:focus-visible{outline:2px solid currentColor;outline-offset:3px}" +
  ".pwh-in{animation:pwh-rise .9s cubic-bezier(.2,.9,.25,1) both}" +
  "@keyframes pwh-rise{from{opacity:0;transform:translateY(38%)}to{opacity:1;transform:none}}" +
  ".pwh-fade{animation:pwh-fade .8s ease both}" +
  "@keyframes pwh-fade{from{opacity:0}to{opacity:1}}" +
  ".pwh-eyebrow>span{display:inline-flex;align-items:center;border:1.5px solid currentColor;border-radius:999px;padding:6px calc(14px - .16em) 6px 14px;line-height:1}" +
  "@container (max-width:520px){.pwh-eyebrow{font-size:9px}.pwh-tagline{font-size:12px}}" +
  "@media (prefers-reduced-motion:reduce){.pwh-in,.pwh-fade{animation:none}.pwh-cta,.pwh-cta svg{transition:none}}";
