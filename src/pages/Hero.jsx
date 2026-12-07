import { site } from "../config.js";

export default function Hero() {
  return (
    <section id="home" className="hero" aria-label={site.name}>
      <div className="hero-top">
        <span>{site.location}</span>
        <span className="hero-degree">
          {site.degree.map((d) => (
            <span key={d}>{d}</span>
          ))}
        </span>
      </div>

      <div className="hero-main">
        <h1 className="hero-name">
          Oscar
          <br />
          Dalton
        </h1>
        <p className="hero-sub">{site.tagline}</p>
      </div>
    </section>
  );
}
