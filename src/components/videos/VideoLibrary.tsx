"use client";

import { useState } from "react";
import Dialog from "@mui/material/Dialog";
import videos, { KAPTCHA_ME_VIDEOS } from "./VideoURLs";
import s from "./VideoLibrary.module.css";

const catalog = [...videos, ...KAPTCHA_ME_VIDEOS]
  .filter((v) => !v.tag.includes("playlist"))
  .map(({ title, url, tag }) => {
    const id = new URL(url).pathname.split("/").pop()!;
    const category = tag.includes("live")
      ? "Live streams"
      : tag.includes("standards")
        ? "Explainers"
        : tag.includes("kaptcha-metadata")
          ? "Kaptcha-me"
          : tag.includes("awareness") && !tag.includes("how to")
            ? "Campaigns"
            : "Tutorials";
    return { id, title, category, keywords: [title, category, ...tag].join(" ").toLowerCase() };
  });
const categories = ["All", ...new Set(catalog.map((v) => v.category))];
const playlist = videos.find((v) => v.tag.includes("playlist"))?.url.split("list=")[1];

export default function VideoLibrary() {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<(typeof catalog)[number]>();
  const terms = query.trim().toLowerCase().split(/\s+/);
  const results = catalog.filter(
    (v) =>
      (filter === "All" || filter === v.category) && terms.every((t) => v.keywords.includes(t)),
  );
  return (
    <main className={s.library}>
      <header>
        <h1>
          Video <em>library</em>
        </h1>
        <input
          type="search"
          aria-label="Search videos"
          placeholder="Search titles or topics…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </header>
      <div className={s.filters}>
        {categories.map((c) => (
          <button
            key={c}
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className={s.row}>
        <span role="status">
          {results.length} {results.length === 1 ? "video" : "videos"}
        </span>
        {playlist && (
          <a href={"https://www.youtube.com/playlist?list=" + playlist}>Developer’s playlist ↗</a>
        )}
      </div>
      <div className={s.grid}>
        {results.map((video) => (
          <button
            key={video.id}
            onClick={() => setActive(video)}
          >
            <span className={s.poster}>
              <img
                loading="lazy"
                src={"https://i.ytimg.com/vi/" + video.id + "/hqdefault.jpg"}
                alt=""
                onError={(e) => {
                  e.currentTarget.hidden = true;
                }}
              />
              <b aria-hidden="true">▶</b>
            </span>
            <small>{video.category}</small>
            {video.title}
          </button>
        ))}
      </div>
      {!results.length && (
        <p>
          No matching videos.{" "}
          <button
            onClick={() => {
              setFilter("All");
              setQuery("");
            }}
          >
            Clear search and filters
          </button>
        </p>
      )}
      <Dialog
        open={!!active}
        onClose={() => setActive(undefined)}
        fullWidth
        maxWidth="md"
        aria-labelledby="video-title"
      >
        {active && (
          <div className={s.player}>
            <div className={s.row}>
              <strong id="video-title">{active.title}</strong>
              <button onClick={() => setActive(undefined)}>Close ×</button>
            </div>
            <iframe
              title={active.title}
              src={"https://www.youtube-nocookie.com/embed/" + active.id + "?autoplay=1&rel=0"}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
            <a
              href={"https://www.youtube.com/watch?v=" + active.id}
              target="_blank"
              rel="noreferrer"
            >
              Watch on YouTube ↗
            </a>
          </div>
        )}
      </Dialog>
    </main>
  );
}
