import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// The page's text is already in the HTML (scripts/prerender.mjs writes which page it is in data-route): take it over as it
// is instead of drawing it again (2027-01-01: phones showed the text at 1.7 s and redrew it at 3.5 s). Any other address starts empty.
const root = document.getElementById("root")!;
const here = window.location.pathname.replace(/\/+$/, "") || "/";
if (root.dataset.route === here) hydrateRoot(root, <App />);
else { root.textContent = ""; createRoot(root).render(<App />); }
