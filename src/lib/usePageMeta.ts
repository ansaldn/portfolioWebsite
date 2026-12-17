import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { metaFor, SITE_URL } from "../data/pages";

function setMeta(selector: string, attr: string, value: string) {
  const el = document.head.querySelector<HTMLElement>(selector);
  if (el) el.setAttribute(attr, value);
}

/**
 * Keeps <title>, description, canonical and Open Graph tags in step with the
 * current route during client-side navigation. The prerendered HTML already
 * carries the same values for the first load.
 */
export function usePageMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const meta = metaFor(pathname);
    const url = SITE_URL + (meta.path === "/" ? "/" : meta.path);
    document.title = meta.title;
    setMeta('meta[name="description"]', "content", meta.description);
    setMeta('meta[property="og:title"]', "content", meta.title);
    setMeta('meta[property="og:description"]', "content", meta.description);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('link[rel="canonical"]', "href", url);
  }, [pathname]);
}
