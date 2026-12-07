# oscar-site

Personal site, live at https://oscarpdalton.com. Vite + React.

```bash
npm install
npm run dev      # localhost:5173
npm run build    # → dist/
```

## Pages

- `/` is one long page: about, research, lately (books, music, films),
  commits, projects, blog, contact.
  Old links (`/about`, `/projects`, `/books`, `/contact`, `/blog`) jump to the
  matching section.
- `/blog/<slug>` is one blog post, set in a monospace face with numbered
  paragraphs, footnotes and a bibliography. Every post is also listed under
  projects, tagged `essay`.
- `/commits` lists every public commit, newest first, grouped by day.
  It loads 100 at a time as you scroll, and each row opens to show the
  full message, comment count, and changed files.
- `/frontend` is a live demo of a text front end for speech synthesis:
  type a sentence and watch three stages normalise it, pronounce it and
  decide where a speaker pauses. Stage 1 runs in the tab as WebAssembly;
  the other two call a model service.

## Editing

| What                      | Where                     |
| ------------------------- | ------------------------- |
| name, degree, links       | `src/config.js`           |
| research areas            | `src/data/research.js`    |
| papers                    | `src/data/works.js`       |
| blog posts and essays     | `src/data/blog.js` (PDFs in `public/writing/`) |
| books (shown under lately) | `src/data/books.js`      |
| pixel icons               | `GLYPHS` in `src/components/Pixel.jsx` |

Nothing under `src/frontend/` or `public/frontend/` is edited here. It is
copied in from [frontend-demo](https://github.com/daltonoscar0/frontend-demo)
by `make sync-site` there, which is where the component, its stylesheet, the
saved evaluation results and the WebAssembly build all come from. Editing the
copy loses the edit on the next sync.

`VITE_FRONTEND_API` points the demo at a model service; it defaults to the
Hugging Face Space and is a build-time value.

Icons are bitmaps of `#` and `.`. Add a new one to `GLYPHS` and use it
with `<Pixel glyph="name" />`.

## Data sources

- GitHub repos and the latest-commit card use the public REST API.
- `/commits` uses GitHub commit search (`author:daltonoscar0`). That
  covers public repos and default branches only, and search returns at
  most 1000 results. Without a token the search limit is about 10
  requests a minute per visitor, so pages are cached in sessionStorage
  for 10 minutes. Opening a commit makes one more request for its file
  list.
- Recently played comes from ListenBrainz (`daltonoscar0`), refreshed every
  60 seconds: `playing-now` and `listens` are read together, whatever is
  playing goes first with a live dot, and the card holds three rows. No key
  or account is needed. Album art comes from the Cover Art Archive, using
  the `caa_id` and `caa_release_mbid` in a listen's `mbid_mapping`; listens
  that were never matched to a recording have no mapping and keep the blank
  square. Rows link to the scrobble's `origin_url`, the Spotify track, when
  it has one, otherwise to the ListenBrainz profile.
  This replaced Last.fm, which answers `403 / error 33, Pro Required` for
  every method unless the account owning the API key has Last.fm Pro.

## Deploy

`npm run deploy` rsyncs `dist/` to the Swarthmore CS server. Pushing to
the `deploy` branch builds the Docker image and pushes it to GHCR.
