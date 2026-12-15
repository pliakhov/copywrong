import React, { useState, useEffect } from "react";
import { lessons } from "./data.js";
import Header from "./components/Header.jsx";
import Watch from "./components/Watch.jsx";
import Legal from "./components/Legal.jsx";
import Platforms from "./components/Platforms.jsx";
import Studio from "./components/Studio.jsx";
import CaseStudies from "./components/CaseStudies.jsx";
import Quiz from "./components/Quiz.jsx";
import Resources from "./components/Resources.jsx";
import About from "./components/About.jsx";
function initialLesson() {
  const n = Number(new URLSearchParams(location.search).get("lesson"));
  return Number.isInteger(n) && n >= 1 && n <= lessons.length ? n - 1 : 0;
}
export default function App() {
  const [lesson, setLesson] = useState(initialLesson),
    [revision, setRevision] = useState(0);
  function chooseLesson(i) {
    setLesson(i);
    setRevision((r) => r + 1);
    document.getElementById("watch")?.scrollIntoView({ block: "start" });
  }
  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      el?.scrollIntoView({ block: "start" });
    }
  }, []);
  return (
    <>
      <Header chooseLesson={chooseLesson} />
      <main>
        <div className="notice">
          <b>NEW!</b> Want to make skits, music, memes or viral videos? Learn
          the rules before you hit upload.{" "}
          <a href="#studio">Simulate uploading a video!»</a>
        </div>
        <Watch
          lesson={lesson}
          chooseLesson={chooseLesson}
          revision={revision}
        />
        <Legal />
        <Platforms />
        <Studio />
        <CaseStudies />
        <Quiz />
        <Resources />
        <About />
      </main>
      <footer>
        CopyWrong! © 2026 • Paul Liakhov   |  {" "}
        <a href="#watch">Back to top ↑</a>
      </footer>
    </>
  );
}
