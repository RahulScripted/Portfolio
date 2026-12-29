// Scripts run only with this request's nonce ('strict-dynamic' lets those scripts load Next's chunks).
// Styles keep 'unsafe-inline' because Framer Motion animates through style attributes, which nonces can't cover.
export function buildCsp(nonce: string, dev: boolean) {
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${dev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    "font-src 'self' data:",
    "img-src 'self' data: blob: https://fonts.gstatic.com",
    "media-src 'self'",
    "connect-src 'self' https://api.web3forms.com https://api.cal.com https://github-contributions-api.jogruber.de",
    "worker-src 'self'",
    "manifest-src 'self'",
    "frame-src 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(dev ? [] : ["upgrade-insecure-requests"]),
  ].join("; ");
}
