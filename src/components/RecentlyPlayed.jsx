import { useState, useEffect } from "react";
import { site } from "../config.js";

const { username } = site.listenbrainz;
const profile = `https://listenbrainz.org/user/${username}`;
const API = `https://api.listenbrainz.org/1/user/${encodeURIComponent(username)}`;
const POLL_MS = 60_000;

// Cover art is keyed by the release a listen was matched to. Plenty of
// listens have no match and plenty of releases have no art, so the image
// hides itself on error and leaves the blank square behind it.
function coverArt(meta) {
  const mbid = meta.additional_info?.release_mbid || meta.mbid_mapping?.release_mbid;
  return mbid ? `https://coverartarchive.org/release/${mbid}/front-250` : "";
}

function toTrack(listen, nowPlaying) {
  const meta = listen.track_metadata || {};
  const recording = meta.additional_info?.recording_mbid || meta.mbid_mapping?.recording_mbid;
  return {
    name: meta.track_name || "",
    artist: meta.artist_name || "",
    art: coverArt(meta),
    href:
      meta.additional_info?.origin_url ||
      (recording ? `https://listenbrainz.org/track/${recording}` : profile),
    nowPlaying,
  };
}

const same = (a, b) => a && b && a.name === b.name && a.artist === b.artist;

export default function RecentlyPlayed() {
  const [tracks, setTracks] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!username) return;
    let cancelled = false;
    // The last answer worth showing. A poll that fails after a good one
    // leaves those tracks up rather than replacing them with an error.
    let lastGood = null;

    async function get(path) {
      const res = await fetch(`${API}/${path}`);
      const data = await res.json().catch(() => null);
      // A missing user comes back as 404 with {code, error} in the body,
      // so check both the status and what arrived.
      if (!res.ok || !data?.payload) throw new Error(data?.error || `listenbrainz ${res.status}`);
      return data.payload.listens || [];
    }

    async function load() {
      try {
        // What is playing is a nicety; the recent listens are the card.
        const [recent, playing] = await Promise.all([
          get("listens?count=3"),
          get("playing-now").catch(() => []),
        ]);
        const now = playing.length ? toTrack(playing[0], true) : null;
        const rest = recent.map((l) => toTrack(l, false)).filter((t) => !same(t, now));
        const played = (now ? [now, ...rest] : rest).slice(0, 3);
        if (cancelled) return;
        lastGood = played;
        setTracks(played);
        setError(false);
      } catch {
        if (!cancelled && !lastGood) setError(true);
      }
    }

    load();
    const interval = setInterval(load, POLL_MS);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="live">
      <p className="live-label">recently played</p>

      {!username ? (
        <div className="card card-empty">
          No ListenBrainz user set in <code>src/config.js</code>.
        </div>
      ) : error ? (
        <a className="card card-empty" href={profile} target="_blank" rel="noreferrer">
          ListenBrainz isn’t answering right now. See listenbrainz.org/user/{username} ↗
        </a>
      ) : !tracks ? (
        <div className="card card-empty">loading…</div>
      ) : tracks.length === 0 ? (
        <div className="card card-empty">
          nothing yet.
        </div>
      ) : (
        <div className="card" style={{ display: "grid", gap: 14 }}>
          {tracks.map((t, i) => (
            <a key={`${t.href}-${i}`} className="track" href={t.href} target="_blank" rel="noreferrer">
              {t.art ? (
                <img
                  className="track-art"
                  src={t.art}
                  alt=""
                  loading="lazy"
                  onError={(e) => (e.currentTarget.style.visibility = "hidden")}
                />
              ) : (
                <div className="track-art" aria-hidden="true" />
              )}
              <div className="track-info">
                <div className="track-name">
                  {t.nowPlaying && <span className="live-dot" aria-label="now playing" />}
                  <span className="clip">{t.name}</span>
                </div>
                <div className="track-artist">{t.artist}</div>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
