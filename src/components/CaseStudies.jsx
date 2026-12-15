import React from "react";
import BakerCase from "./BakerCase.jsx";

export default function CaseStudies() {
  return (
    <section id="cases" className="module">
      <h2 className="bar">Featured Stories </h2>
      <div className="module-inner">
        <BakerCase />
        <div className="case">
          <div className="case-art">
            ♫
            <span>
              {" "}
              SOUND
              <br /> UNAVAILABLE
            </span>
          </div>
          <div>
            <h2>Tiktok without music</h2>
            <p>
              In early 2024, Universal Music Group's licensing agreement with
              TikTok expired, and songs were removed. On May 2, the companies
              announced a new licensing agreement. This shows that creators'
              access to sounds can change when platforms and rights holders
              renegotiate.{" "}
              <a className="ref" href="#s10">
                [10]
              </a>{" "}
              <a className="ref" href="#s11">
                [11]
              </a>
            </p>
            <p>
              <b>Think about it:</b> If your skit relies on a song for its
              punchline, what happens when the sound disappears?
            </p>
          </div>
        </div>
        <h3>Why copyright literacy matters</h3>
        <p>
          Copyright literacy can help protect content creators from legal
          liability and platform bans while allowing creators to monetize and
          protect their original works. Copyright is a practical skill that can
          impact how you produce, monetize and distribute your original content.
        </p>
      </div>
    </section>
  );
}
