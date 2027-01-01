// Build-time only (scripts/prerender.mjs): the HTML of each public page, so search engines and
// link previews get the real text without running JavaScript. The browser then renders the app
// over it as usual (main.tsx takes it over without drawing it again).
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { Site } from "./App";
import { PAGES as PRODUCT } from "./pages/NextPages";
import { ALL } from "./blog/posts";

const PAGES = ["/", "/roi", "/pricing", "/story", "/privacy", "/terms", "/delete-account", "/square", "/results", "/salonultimate", "/blog",
  ...ALL.map(p => `/blog/${p.slug}`), ...Object.keys(PRODUCT).map(slug => `/${slug}`)];     // /missed-calls, /reviews, ...

export function render(route: string): string {
  return renderToString(<StaticRouter location={route}><Site /></StaticRouter>);
}

export const routes = PAGES;

// For the article structured data (scripts/prerender.mjs).
export const posts = ALL.map(({ slug, title, description, date, author }) => ({ slug, title, description, date, author }));
