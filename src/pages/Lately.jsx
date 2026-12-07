import SectionHead from "../components/SectionHead.jsx";
import RecentlyPlayed from "../components/RecentlyPlayed.jsx";
import RecentlyWatched from "../components/RecentlyWatched.jsx";
import BooksNote from "../components/BooksNote.jsx";

export default function Lately() {
  return (
    <section id="lately" className="block" aria-label="Lately">
      <SectionHead n="03" title="lately" />

      <BooksNote />

      <div className="live-row">
        <RecentlyPlayed />
        <RecentlyWatched />
      </div>
    </section>
  );
}
