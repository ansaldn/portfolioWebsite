// Build-time renderer used by scripts/prerender.mjs. Not shipped to browsers.
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { ThemeProvider } from "./theme/ThemeProvider";

export function render(url: string): string {
  return renderToString(
    <ThemeProvider>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </ThemeProvider>,
  );
}

export { pages, notFoundMeta, SITE_URL } from "./data/pages";
