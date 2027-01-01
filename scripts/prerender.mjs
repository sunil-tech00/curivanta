// After `vite build` and page-meta.mjs: puts each public page's rendered HTML inside
// <div id="root"> of its index.html, and adds structured data (JSON-LD) to the homepage.
import fs from "node:fs";
import path from "node:path";
import { createServer } from "vite";

const DIST = "dist";
const SITE = "https://curivanta.com";
// Booking-system pages (/square, /salonultimate) get FAQ structured data too.
const FAQ_PAGES = { "/square": "Square", "/salonultimate": "SalonUltimate", "/reviews": "Curivanta Reviews", "/best-ai-receptionist-salons": "salons", "/best-ai-receptionist-square": "Square Appointments salons" };
// Booking-system pages: what the product does with that system, for AI search and rich results. Kept to claims the
// page itself makes (SalonUltimatePage.tsx / SquarePage), and the same plans and prices as /pricing.
const INTEGRATIONS = {
  "/salonultimate": {
    description: "AI front desk for salons that use SalonUltimate (BookedBy): recognizes clients by phone number, offers their usual stylist, books, moves and cancels appointments directly in the SalonUltimate appointment book, answers calls and texts, and sends Google review requests after checkout.",
    features: ["Books directly into the SalonUltimate appointment book", "Recognizes returning clients by phone number",
      "Offers each client's usual stylist first", "Live openings from SalonUltimate online booking (BookedBy)",
      "AI call answering and missed-call text-back", "Clients can move or cancel within a cutoff you set",
      "Cover the Chair: rebooks a sick stylist's clients", "Google review requests after checkout",
      "Connects as a Receptionist employee; no owner password shared"],
  },
};

const vite = await createServer({ server: { middlewareMode: true, hmr: false }, appType: "custom", logLevel: "error" });
try {
  const { render, routes, posts } = await vite.ssrLoadModule("/src/prerender.tsx");
  for (const route of routes) {
    const file = path.join(DIST, route === "/" ? "" : route.slice(1), "index.html");
    let html = fs.readFileSync(file, "utf8");
    const body = render(route);
    if (!html.includes('<div id="root"></div>')) throw new Error(`prerender: no empty root in ${file}`);
    html = html.replace('<div id="root"></div>', () => `<div id="root" data-route="${route}">${body}</div>`);
    if (route === "/") html = html.replace("</head>", `${jsonLd(body)}\n  </head>`);
    else if (FAQ_PAGES[route]) html = html.replace("</head>", `${faqLd(body, route)}\n  </head>`);
    else if (route.startsWith("/blog/")) html = html.replace("</head>", `${articleLd(posts.find(p => `/blog/${p.slug}` === route))}\n  </head>`);
    else if (faqOf(body).length >= 3) html = html.replace("</head>", `${pageFaqLd(body, route, html)}\n  </head>`);
    fs.writeFileSync(file, html);
    console.log(`prerender: ${route} (${Math.round(body.length / 1024)} KB)`);
  }
} finally {
  await vite.close();
}
// Old addresses merged into another page: a tiny page that sends visitors on (render.yaml also redirects them).
for (const [from, to] of [["/reviews-plan", "/reviews"]]) {
  fs.mkdirSync(path.join(DIST, from.slice(1)), { recursive: true });
  fs.writeFileSync(path.join(DIST, from.slice(1), "index.html"), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Curivanta</title>
<meta http-equiv="refresh" content="0; url=${to}"><link rel="canonical" href="${SITE}${to}"><meta name="robots" content="noindex">
<script>location.replace(${JSON.stringify(to)} + location.search + location.hash)</script></head>
<body><a href="${to}">Continue to ${SITE}${to}</a></body></html>`);
}
// Vite's module runner can leave handles open; the work is done, so end the build step here.
process.exit(0);

function text(s) {
  return s.replace(/<[^>]+>/g, "").replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();
}

// FAQ answers come from the rendered page, so the structured data always matches what's shown.
function faqOf(body) {
  return [...body.matchAll(/<details><summary>(.*?)<\/summary><p>(.*?)<\/p><\/details>/g)]
    .map(([, q, a]) => ({ "@type": "Question", name: text(q), acceptedAnswer: { "@type": "Answer", text: text(a) } }));
}

// The booking-system pages: their FAQ, and what the page is about.
function faqLd(body, route) {
  const faq = faqOf(body);
  if (faq.length < 5) throw new Error(`prerender: found only ${faq.length} FAQ entries on ${route}`);
  const integ = INTEGRATIONS[route];
  const app = { "@type": "SoftwareApplication", name: "Curivanta", url: `${SITE}/` };
  if (integ) Object.assign(app, {
    name: `Curivanta for ${FAQ_PAGES[route]}`, applicationCategory: "BusinessApplication", operatingSystem: "Web, iOS, Android",
    description: integ.description, featureList: integ.features, softwareRequirements: FAQ_PAGES[route],
    publisher: { "@type": "Organization", "@id": `${SITE}/#org`, name: "Curivanta", url: `${SITE}/` },
    offers: [["Light", "99"], ["Pro", "149"]].map(([name, price]) => ({ "@type": "Offer", name, price, priceCurrency: "USD",
      priceSpecification: { "@type": "UnitPriceSpecification", price, priceCurrency: "USD", unitText: "MONTH" },
      url: `https://app.curivanta.com/start?plan=${name.toLowerCase()}` })),
  });
  const graph = [
    { "@type": "WebPage", "@id": `${SITE}${route}`, url: `${SITE}${route}`, name: `Curivanta for ${FAQ_PAGES[route]}`,
      isPartOf: { "@id": `${SITE}/#site` }, about: app,
      mentions: { "@type": "SoftwareApplication", name: FAQ_PAGES[route] } },
    { "@type": "FAQPage", mainEntity: faq },
  ];
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return `    <script type="application/ld+json">${json}</script>`;
}

// Any other page with 3+ questions and answers (pricing, feature pages): the FAQ as shown, so search and AI answers
// can quote it.
function pageFaqLd(body, route, html) {
  const title = text((html.match(/<title>(.*?)<\/title>/s) || [, "Curivanta"])[1]);
  const graph = [
    { "@type": "WebPage", "@id": `${SITE}${route}`, url: `${SITE}${route}`, name: title, isPartOf: { "@id": `${SITE}/#site` },
      about: { "@type": "SoftwareApplication", name: "Curivanta", url: `${SITE}/` } },
    { "@type": "FAQPage", mainEntity: faqOf(body) },
  ];
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return `    <script type="application/ld+json">${json}</script>`;
}

// Each blog article: what it is, who wrote it and when (for search results).
function articleLd(p) {
  const url = `${SITE}/blog/${p.slug}`;
  const json = JSON.stringify({ "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title,
    description: p.description, datePublished: p.date, url, mainEntityOfPage: url, image: `${SITE}/brand/og-chairs-full.jpg`,
    author: { "@type": "Organization", name: p.author, url: `${SITE}/` },
    publisher: { "@type": "Organization", name: "Curivanta", logo: { "@type": "ImageObject", url: `${SITE}/brand/logo-light.png` } } })
    .replace(/</g, "\\u003c");
  return `    <script type="application/ld+json">${json}</script>`;
}

function jsonLd(body) {
  const faq = [...body.matchAll(/<details><summary>(.*?)<\/summary><p>(.*?)<\/p><\/details>/g)]
    .map(([, q, a]) => ({ "@type": "Question", name: text(q), acceptedAnswer: { "@type": "Answer", text: text(a) } }));
  if (faq.length < 5) throw new Error(`prerender: found only ${faq.length} FAQ entries`);
  const plan = (name, price, desc) => ({ "@type": "Offer", name, price, priceCurrency: "USD", description: desc,
    priceSpecification: { "@type": "UnitPriceSpecification", price, priceCurrency: "USD", unitText: "MONTH" },
    url: `https://app.curivanta.com/start?plan=${name.toLowerCase()}` });
  const graph = [
    { "@type": "Organization", "@id": `${SITE}/#org`, name: "Curivanta", legalName: "AUM SL LLC", url: `${SITE}/`,
      logo: `${SITE}/brand/logo-light.png`, email: "hello@curivanta.com",
      sameAs: ["https://www.youtube.com/@Curivantaapp", "https://www.facebook.com/curivantaapp",
               "https://www.instagram.com/curivantaapp"] },
    { "@type": "WebSite", "@id": `${SITE}/#site`, url: `${SITE}/`, name: "Curivanta", publisher: { "@id": `${SITE}/#org` } },
    { "@type": "SoftwareApplication", name: "Curivanta", applicationCategory: "BusinessApplication",
      operatingSystem: "Web, iOS, Android", url: `${SITE}/`, publisher: { "@id": `${SITE}/#org` },
      description: "AI front desk for hair salons and solo stylists that helps keep chairs full: texts back missed calls, knows returning clients and their usual stylist, books into SalonUltimate or Square, texts a sick stylist's clients to keep or move their appointments, sends Google review requests, and answers calls with AI on Light and Pro.",
      // Same as the pricing page (PricingNext.tsx): one shared allowance, no setup fee and the first month free.
      offers: [plan("Starter", "49", "For solo stylists: 700 texts and call minutes a month, any mix. No setup fee, first month free."),
               plan("Light", "99", "For salons with a team: 1,300 texts and call minutes a month, any mix, plus 30 minutes of calls answered by the AI. No setup fee, first month free."),
               plan("Pro", "149", "The AI answers calls: 1,800 texts and call minutes a month, any mix, plus 200 minutes of calls answered by the AI. No setup fee, first month free.")] },
    { "@type": "FAQPage", mainEntity: faq },
  ];
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return `    <script type="application/ld+json">${json}</script>`;
}
