// Runs before first paint (external so the CSP can forbid inline scripts).
// Repeat visit in this session: hide the prerendered preloader before it is ever drawn.
try {
  if (sessionStorage.getItem("intro_seen")) document.documentElement.classList.add("intro-seen");
} catch (e) {
  // Storage blocked: show the preloader, which is the safe default.
}
