import { Suspense, lazy, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Nav from "./components/Nav.jsx";
import CursorTrail from "./components/CursorTrail.jsx";
import Hero from "./pages/Hero.jsx";
import About from "./pages/About.jsx";
import Research from "./pages/Research.jsx";
import Lately from "./pages/Lately.jsx";
import Projects from "./pages/Projects.jsx";
import Contact from "./pages/Contact.jsx";
import Commits, { CommitsSection } from "./pages/Commits.jsx";
import BlogPost, { BlogSection } from "./pages/Blog.jsx";
// The TTS front-end demo. Source of truth is the frontend-demo repo, which
// copies the component, its stylesheet and the saved evaluation results into
// src/frontend/ and the WebAssembly build into public/frontend/ with
// `make sync-site`. Lazy, because it carries three result files and only the
// /frontend route needs them.
const Frontend = lazy(() => import("./frontend/Frontend.jsx"));

function Home() {
  const { pathname, hash } = useLocation();

  // A hash means a link asked for a section (main.jsx has already decided
  // which hashes count). Everything else opens at the top, including arriving
  // here from a post, where the old scroll position would otherwise carry
  // over. All of it is instant: the page scrolls smoothly for the reader,
  // and animating a landing means showing the wrong part of the page first.
  useEffect(() => {
    const id = hash ? hash.slice(1) : "";
    if (!id) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    const go = () => document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" });
    requestAnimationFrame(go);
    // Sections above can grow once GitHub data arrives; land again after
    // that, unless the reader has started scrolling in the meantime.
    let taken = false;
    const release = () => (taken = true);
    const events = ["wheel", "touchstart", "keydown"];
    events.forEach((e) => window.addEventListener(e, release, { once: true, passive: true }));
    const t = setTimeout(() => !taken && go(), 900);
    return () => {
      clearTimeout(t);
      events.forEach((e) => window.removeEventListener(e, release));
    };
  }, [pathname, hash]);

  return (
    <>
      <main>
        <Hero />
        <About />
        <Research />
        <Lately />
        <CommitsSection />
        <Projects />
        <BlogSection />
      </main>
      <Contact />
    </>
  );
}

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/commits" element={<Commits />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route
          path="/frontend"
          element={
            <Suspense fallback={<main className="fx-boot">loading…</main>}>
              <Frontend />
            </Suspense>
          }
        />
        <Route path="*" element={<Home />} />
      </Routes>
      <Nav />
      <CursorTrail />
    </>
  );
}
