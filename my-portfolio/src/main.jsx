import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);

/* ── SCROLL-REVEAL via IntersectionObserver ── */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        observer.unobserve(e.target); // fire once
      }
    });
  },
  { threshold: 0.12 }
);

// observe all .reveal elements (including ones added later by React)
function observeReveal() {
  document.querySelectorAll(".reveal:not(.visible)").forEach((el) => {
    observer.observe(el);
  });
}

// initial pass + re-check after React renders
observeReveal();
setTimeout(observeReveal, 500);
