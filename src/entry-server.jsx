import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { prerenderToNodeStream } from "react-dom/static";
import { StaticRouter } from "react-router-dom";
import App from "./App.jsx";

export { caseStudies } from "@types/case-studies";

const tree = (url) => (
  <StrictMode>
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  </StrictMode>
);

// Build-time render of one route to HTML.
export async function render(url) {
  const errors = [];
  // Pass 1 waits for every lazy section to load. A failing section would ship as an empty fallback, so fail the build.
  const { prelude } = await prerenderToNodeStream(tree(url), { onError: (error) => void errors.push(error) });
  for await (const chunk of prelude) void chunk;
  if (errors.length) throw errors[0];
  // Pass 2: with the lazies resolved, renderToString writes content in place, without the inline
  // $RC reveal scripts streaming adds. Those would need 'unsafe-inline' in the CSP.
  return renderToString(tree(url));
}
