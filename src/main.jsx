import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./styles.css";

// Where a load lands is decided once, here, before React renders.
// `scrollRestoration = "manual"` is what actually stops the browser putting
// back the offset it saved for this history entry; the rest is deciding what
// the address means.
//
// A #hash is not always a deep link. The dock rewrites the address as you
// jump to a section (see Nav.jsx), so a plain reload would re-jump to
// wherever you last were. Those are marked with history.state.dock and
// dropped. A hash somebody actually linked to, like /blog/<slug>#p12, is
// kept and handled by the page that owns it: Home scrolls to the section,
// BlogPost to the paragraph or note.
//
// Old paths become /#section instead of plain "/", because this rewrite runs
// before the router reads the address and a bare "/" would lose the section.
const LEGACY_SECTION = {
  "/about": "about",
  "/projects": "projects",
  "/books": "lately",
  "/contact": "contact",
  "/blog": "blog",
};

if ("scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}
{
  const path = window.location.pathname.replace(/\/$/, "");
  const section = LEGACY_SECTION[path];
  if (section) {
    window.history.replaceState(null, "", `/#${section}`);
  } else if (window.location.hash && window.history.state?.dock === true) {
    window.history.replaceState(null, "", window.location.pathname);
  }
  if (!window.location.hash) window.scrollTo(0, 0);
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
