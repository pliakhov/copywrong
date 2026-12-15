import React, { useState } from "react";
import { platformData } from "../data.js";
export default function Platforms() {
  const [platform, setPlatform] = useState("youtube"),
    [review, setReview] = useState(false);
  const p = platformData[platform];
  return (
    <section id="platforms" className="module">
      <h2 className="bar">Technological Literacy </h2>
      <div className="module-inner">
        <h2>Same video, but different rules for different platforms.</h2>
        <div className="tabs" role="group" aria-label="Choose platform">
          {["youtube", "tiktok"].map((key) => (
            <button
              key={key}
              className={"platform-tab" + (platform === key ? " selected" : "")}
              data-platform={key}
              aria-pressed={platform === key}
              onClick={() => {
                setPlatform(key);
                setReview(false);
              }}
            >
              {key === "youtube" ? "YouTube" : "TikTok"}
            </button>
          ))}
        </div>
        <div className="platform-layout">
          <div className="phone">
            <div className="phone-top" id="phone-brand">
              {p.brand}
            </div>
            <div className="phone-video">
              <span>▶</span>
              <small>My first skit!</small>
            </div>
            <div id="phone-alert" className="phone-alert">
              {p.alert}
            </div>
            <p id="phone-copy">{p.copy}</p>
            <button id="phone-review" onClick={() => setReview(true)}>
              Review notification
            </button>
          </div>
          <div
            id="platform-info"
            dangerouslySetInnerHTML={{ __html: p.info }}
          />
        </div>
        <div id="review-result" className="callout" hidden={!review}>
          {p.review}
        </div>
        <div className="callout">
          <b>Cross-posting TikTok alert!</b> Using a track in TikTok does not
          necessarily allow using that same track on YouTube. You should check the
          relevant music rights, account type, promotional uses and specific rules for each
          platform.
        </div>
        <p>
          <b>Remember! </b> Automated copyright flagging is not a legal decision about
          infringement. A published video without a claim is not necessarily legal
          either. <a href="#baker-case">For your reference, you may read the Brock Baker case study »</a>
        </p>
      </div>
    </section>
  );
}
