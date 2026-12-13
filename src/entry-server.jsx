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

export async function render(url) {
  const errors = [];
  const { prelude } = await prerenderToNodeStream(tree(url), { onError: (error) => void errors.push(error) });
  for await (const chunk of prelude) void chunk;
  if (errors.length) throw errors[0];
  return renderToString(tree(url));
}
