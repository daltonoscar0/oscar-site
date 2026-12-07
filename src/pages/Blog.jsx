import { Fragment, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import Pixel from "../components/Pixel.jsx";
import SectionHead from "../components/SectionHead.jsx";
import { posts, postHref, readingMinutes, formatDate } from "../data/blog.js";

// Home page section: every post, newest first.
export function BlogSection() {
  return (
    <section id="blog" className="block" aria-label="Blog">
      <SectionHead n="06" title="blog">
        <span>{posts.length} {posts.length === 1 ? "post" : "posts"}</span>
      </SectionHead>

      {posts.length === 0 ? (
        <p className="empty">nothing here yet.</p>
      ) : (
        <ul className="list blog-list">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link to={postHref(p)} className="px-host">
                <Pixel glyph="doc" size={18} spread={1.2} />
                <span className="list-main">
                  <span className="list-title">{p.title}</span>
                  {p.description && <span className="list-desc">{p.description}</span>}
                </span>
                <span className="list-meta">
                  {formatDate(p.date)} · {readingMinutes(p)} min
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

// "[^3]" in a paragraph becomes a superscript link to note 3.
function withNotes(text, slug) {
  return text.split(/(\[\^\d+\])/).map((part, i) => {
    const m = part.match(/^\[\^(\d+)\]$/);
    if (!m) return <Fragment key={i}>{part}</Fragment>;
    const n = m[1];
    return (
      <sup key={i} id={`${slug}-ref-${n}`} className="post-ref">
        <a href={`#${slug}-note-${n}`} aria-label={`note ${n}`}>[{n}]</a>
      </sup>
    );
  });
}

const pad = (n) => String(n).padStart(2, "0");

// /blog/:slug
export default function BlogPost() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);

  useEffect(() => {
    document.title = post ? `${post.title} · Oscar Dalton` : "blog · Oscar Dalton";
    // Open at the top unless the link points at a paragraph or note. The
    // paragraph is found here rather than left to the browser: by the time
    // the post has rendered the browser has given up on the fragment.
    const id = window.location.hash.slice(1);
    const target = id ? document.getElementById(id) : null;
    if (target) target.scrollIntoView({ behavior: "instant", block: "start" });
    else window.scrollTo({ top: 0, behavior: "instant" });
    return () => {
      document.title = "Oscar Dalton";
    };
  }, [post]);

  if (!post) {
    return (
      <main className="post-page">
        <p className="post-path">
          <Link to="/#blog">~/blog</Link>/{slug}
        </p>
        <p className="empty">404: no post by that name.</p>
      </main>
    );
  }

  const [title, subtitle] = post.title.split(/:\s(?=On\s)/);

  return (
    <main className="post-page">
      <p className="post-path">
        <Link to="/#blog">~/blog</Link>/{post.slug}.md
      </p>

      <header className="post-head">
        <p className="post-meta">
          <span>// {formatDate(post.date)}</span>
          <span>{readingMinutes(post)} min read</span>
          <span>{post.body.length} ¶</span>
          {post.pdf && (
            <a href={post.pdf} target="_blank" rel="noreferrer">
              pdf ↗
            </a>
          )}
        </p>
        <h1 className="post-title">
          {title}
          {subtitle && <span className="post-sub">: {subtitle}</span>}
        </h1>
        <p className="post-by">by Oscar Dalton</p>
      </header>

      <article className="post-body">
        {post.body.map((para, i) => (
          <div className="post-para" key={i} id={`p${i + 1}`}>
            <a className="post-ln" href={`#p${i + 1}`} aria-hidden="true" tabIndex={-1}>
              {pad(i + 1)}
            </a>
            <p>{withNotes(para, post.slug)}</p>
          </div>
        ))}
      </article>

      {post.notes?.length > 0 && (
        <section className="post-notes" aria-label="Notes">
          <h2 className="post-h2">/* notes */</h2>
          <ol>
            {post.notes.map((note, i) => (
              <li key={i} id={`${post.slug}-note-${i + 1}`}>
                <span className="post-ln">[{i + 1}]</span>
                <span>
                  {note}{" "}
                  <a href={`#${post.slug}-ref-${i + 1}`} className="post-back" aria-label="back to text">
                    ↩
                  </a>
                </span>
              </li>
            ))}
          </ol>
        </section>
      )}

      {post.bibliography?.length > 0 && (
        <section className="post-notes" aria-label="Bibliography">
          <h2 className="post-h2">/* bibliography */</h2>
          <ul>
            {post.bibliography.map((b, i) => (
              <li key={i}>
                <span className="post-ln">-</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="post-foot">
        <Link to="/#blog" className="side-link">
          ← back to the blog
        </Link>
      </p>
    </main>
  );
}
