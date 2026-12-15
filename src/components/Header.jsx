import React, { useState, useEffect } from "react";
import { lessons } from "../data.js";
export default function Header({ chooseLesson }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null);
  function search(e) {
    e.preventDefault();
    const q = query.trim().toLowerCase();
    setResults(
      q
        ? lessons
            .map((l, i) =>
              JSON.stringify(l).toLowerCase().includes(q) ? i : null,
            )
            .filter((i) => i !== null)
        : null,
    );
  }
  useEffect(() => {
    const close = (e) => {
      if (!e.target.closest(".search")) setResults(null);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);
  return (
    <header className="masthead">
      <div className="top">
        <a className="logo" href="#watch" aria-label="CopyWrong home">
          Copy<span>Wrong!</span>
          <small>A copyright literacy toolkit</small>
        </a>
        <div className="search">
          <form id="search" onSubmit={search}>
            <label className="sr" htmlFor="query">
              Search lessons
            </label>
            <input
              id="query"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search copyright, music, memes..."
            />
            <button>Search</button>
          </form>
          <div id="search-results" hidden={!results}>
            {results?.length
              ? results.map((i) => (
                  <button
                    key={i}
                    onClick={() => {
                      chooseLesson(i);
                      setResults(null);
                    }}
                  >
                    {lessons[i].title}
                  </button>
                ))
              : "No lessons found. Try music, parody or TikTok."}
          </div>
        </div>
        <div className="toplinks">
          <a href="#resources">Help</a> | <a href="#about">About</a>
        </div>
      </div>
      <nav>
        <a className="active" href="#watch">
          Home
        </a>
        <a href="#lessons">Videos</a>
        <a href="#legal">Legal literacy</a>
        <a href="#platforms">Technological literacy</a>
        <a href="#resources">Resources</a>
        <a className="upload" href="#studio">
          ↑ Upload!
        </a>
      </nav>
    </header>
  );
}
