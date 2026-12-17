import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { ThemeProvider } from "./theme/ThemeProvider";

// Each page is prerendered to static HTML at build time (see
// scripts/prerender.mjs) so crawlers and link previews get real content.
// The client renders fresh over it rather than hydrating: the markup is the
// same, and this avoids hydration warnings from theme-dependent UI.
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ThemeProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>,
);
