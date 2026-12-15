import React, { useState, useEffect } from "react";
import { lessons } from "../data.js";
function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
function useStored(key, initial) {
  const [value, setValue] = useState(() => load(key, initial));
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }, [key, value]);
  return [value, setValue];
}
export default function Watch({ lesson, chooseLesson, revision }) {
  const [slide, setSlide] = useState(0),
    [playing, setPlaying] = useState(false),
    [theater, setTheater] = useState(false),
    [message, setMessage] = useState("");
  const [ratings, setRatings] = useStored("cw-ratings", {}),
    [favorites, setFavorites] = useStored("cw-favorites", []),
    [subscribed, setSubscribed] = useStored("cw-sub", false);
  const l = lessons[lesson],
    episode = String(lesson + 1).padStart(2, "0");
  useEffect(() => {
    setSlide(0);
    setPlaying(false);
    setMessage("");
  }, [lesson, revision]);
  useEffect(() => {
    if (!playing || slide >= 3) return;
    const timer = setTimeout(() => {
      setSlide((s) => s + 1);
      if (slide === 2) setPlaying(false);
    }, 11000);
    return () => clearTimeout(timer);
  }, [playing, slide]);
  useEffect(() => {
    document.body.classList.toggle("theater", theater);
    return () => document.body.classList.remove("theater");
  }, [theater]);
  function move(delta) {
    setPlaying(false);
    setSlide((s) => Math.min(3, Math.max(0, s + delta)));
  }
  function play() {
    if (playing) {
      setPlaying(false);
      return;
    }
    const next = slide === 3 ? 1 : slide + 1;
    setSlide(next);
    setPlaying(next < 3);
  }
  function favorite() {
    setFavorites((old) =>
      old.includes(lesson) ? old.filter((i) => i !== lesson) : [...old, lesson],
    );
  }
  async function share() {
    const u = new URL(location.href);
    u.searchParams.set("lesson", lesson + 1);
    u.hash = "watch";
    try {
      await navigator.clipboard.writeText(u.href);
      setMessage("Lesson link copied.");
    } catch {
      setMessage("Lesson link: " + u.href);
    }
  }
  return (
    <div className="watch-layout" id="watch">
      <section className="watch">
        <div className="breadcrumb">
          Home &gt; Education &gt; Creator School
        </div>
        <h1 id="video-title">{l.title}</h1>
        <div className="player" id="player">
          <div className={"screen" + (slide ? " reading" : "")} id="screen">
            <div className="film-grain"></div>
            <div className="screen-copy">
              <span className="eyebrow">
                COPYWRONG! ORIGINAL • EPISODE {episode}
              </span>
              <h2 id="screen-title">
                {slide ? l.cards[slide - 1][0] : l.cover}
              </h2>
              <p id="screen-subtitle">
                {slide ? l.cards[slide - 1][1] : l.sub}
              </p>
            </div>
            <svg className="mascot" viewBox="0 0 250 230" aria-hidden="true">
              <path
                d="M30 220 Q30 150 110 143 Q195 145 209 220"
                fill="#e9a829"
                stroke="#111"
                strokeWidth="5"
              ></path>
              <path
                d="M86 151 L115 180 L146 151"
                fill="#fff"
                stroke="#111"
                strokeWidth="4"
              ></path>
              <rect
                x="58"
                y="45"
                width="114"
                height="115"
                rx="42"
                fill="#f5c69d"
                stroke="#111"
                strokeWidth="5"
              ></rect>
              <path
                d="M50 81 Q40 28 109 20 Q172 11 180 77 L158 62 L142 78 L121 54 L96 75 L77 63 Z"
                fill="#35291f"
                stroke="#111"
                strokeWidth="5"
              ></path>
              <path
                d="M49 89 Q26 89 42 111 L59 116 M174 89 Q196 86 185 111 L171 116"
                fill="#f5c69d"
                stroke="#111"
                strokeWidth="4"
              ></path>
              <circle cx="92" cy="99" r="6"></circle>
              <circle cx="140" cy="99" r="6"></circle>
              <path
                d="M96 122 Q117 145 139 119"
                fill="#fff"
                stroke="#111"
                strokeWidth="4"
              ></path>
              <g transform="rotate(-12 185 164)">
                <rect
                  x="155"
                  y="136"
                  width="81"
                  height="60"
                  rx="6"
                  fill="#444"
                  stroke="#111"
                  strokeWidth="5"
                ></rect>
                <circle
                  cx="205"
                  cy="166"
                  r="21"
                  fill="#111"
                  stroke="#ccc"
                  strokeWidth="4"
                ></circle>
                <circle cx="205" cy="166" r="11" fill="#75b5d4"></circle>
                <rect
                  x="165"
                  y="128"
                  width="24"
                  height="11"
                  fill="#333"
                  stroke="#111"
                  strokeWidth="3"
                ></rect>
              </g>
              <path
                d="M147 195 Q174 167 184 182 L180 200 L161 220"
                fill="#f5c69d"
                stroke="#111"
                strokeWidth="4"
              ></path>
            </svg>
            <button
              id="play-overlay"
              hidden={slide !== 0}
              onClick={play}
              className="play-overlay"
              aria-label="Start illustrated lesson"
            >
              ▶
            </button>
            <div className="corner"></div>
          </div>
          <div className="controls">
            <button
              id="play"
              aria-label={playing ? "Pause lesson" : "Play lesson"}
              onClick={play}
            >
              {playing ? "Ⅱ" : "▶"}
            </button>
            <span id="slide-counter">{slide} / 3</span>
            <div className="track">
              <div
                id="progress"
                style={{ width: `${(slide / 3) * 100}%` }}
              ></div>
            </div>
            <button
              id="prev"
              disabled={slide === 0}
              onClick={() => move(-1)}
              aria-label="Previous lesson card"
            >
              ◀
            </button>
            <button
              id="next"
              disabled={slide === 3}
              onClick={() => move(1)}
              aria-label="Next lesson card"
            >
              ▶|
            </button>
            <button
              id="expand"
              onClick={() => setTheater((t) => !t)}
              aria-pressed={theater}
              aria-label="Toggle theater view"
            >
              ▣
            </button>
          </div>
        </div>
        <div className="video-meta">
          <div>
            <span className="stars" aria-label="Rate this lesson">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  data-rating={n}
                  className={
                    ratings[lesson] && n > ratings[lesson] ? "dim" : ""
                  }
                  aria-label={`Rate ${n} stars`}
                  onClick={() => setRatings((old) => ({ ...old, [lesson]: n }))}
                >
                  ★
                </button>
              ))}
            </span>
          </div>
          <strong>
            Creator School • Episode <span id="episode-number">{episode}</span>
          </strong>
        </div>
        <div className="actions">
          <span id="action-msg" role="status">
            {message}
          </span>
        </div>
        <div className="description">
          <b>
            From: <a href="#about">Content Creator</a>
          </b>{" "}
          <span className="label">Educational channel</span>
          <p id="video-description">{l.desc}</p>
          <p>
            <b>Category:</b> Education   <b>Tags:</b> copyright, skits, remix,
            YouTube, TikTok
          </p>
          <small>
            Interactive lessons, pending video recordings. Use the
            video player arrows to browse each lesson card.
          </small>
        </div>
      </section>
      <aside className="related" id="lessons">
        <h2 className="bar">
          Related Videos <small>6 lessons</small>
        </h2>
        <div id="playlist">
          {lessons.map((item, i) => (
            <button
              key={i}
              className={"lesson" + (i === lesson ? " current" : "")}
              aria-pressed={i === lesson}
              onClick={() => chooseLesson(i)}
            >
              <span
                className="thumb"
                style={{
                  background: `linear-gradient(140deg,${item.color},#20252d)`,
                }}
              >
                <b>{item.icon}</b>
                <i>0{i + 1}</i>
              </span>
              <span>
                <strong>{item.title}</strong>
                <small>Content Creator</small>
                <small>3 illustrated cards</small>
              </span>
            </button>
          ))}
        </div>
        <div className="channel">
          <div className="avatar">©</div>
          <div>
            <b>Content Creator</b>
            <br />
            <small>Creator education • Canada</small>
            <br />
            <button
              id="subscribe"
              aria-pressed={subscribed}
              onClick={() => setSubscribed((s) => !s)}
            >
              {subscribed ? "✓ Subscribed" : "Subscribe"}
            </button>
          </div>
        </div>
        <div className="box">
          <h3>Creator Bulletin</h3>
          <p>★ Giving credit is not the same as permission.</p>
          <p>★ A copyright claim is not a court ruling.</p>
          <p>★ Platform music permissions may not travel with your video.</p>
          <a href="#legal">Learn more »</a>
        </div>
      </aside>
    </div>
  );
}
