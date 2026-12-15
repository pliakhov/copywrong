import React, { useState } from "react";
export default function Studio() {
  const [sound, setSound] = useState("original"),
    [clip, setClip] = useState("own"),
    [destination, setDestination] = useState("youtube"),
    [sponsored, setSponsored] = useState(false),
    [result, setResult] = useState(null);
  function simulate() {
    let flags = [],
      tips = [];
    const s = sound,
      c = clip,
      d = destination,
      ad = sponsored;
    if (s === "hit")
      flags.push(
        "Music: obtain permission or identify an applicable legal exception before using the downloaded track.",
      );
    if (s === "app") {
      if (d !== "tiktok")
        flags.push(
          "Cross-posting: TikTok in-app permissions may not cover YouTube.",
        );
      else
        tips.push(
          "Check the terms for the selected TikTok sound and your account.",
        );
      if (ad)
        flags.push(
          "Promotional content: check the Commercial Music Library or obtain the necessary licences.",
        );
    }
    if (s === "original")
      tips.push(
        "Original music: confirm you have both composition and recording rights.",
      );
    if (c === "movie")
      flags.push(
        "Movie clip: decorative use is not automatically fair dealing. Consider permission or replacement.",
      );
    if (c === "parody")
      flags.push(
        "Parody: assess the Canadian fair dealing purpose and fairness factors; a parody label is not enough.",
      );
    if (c === "own")
      tips.push(
        "Original footage: confirm no third-party material or other rights need copyright clearance or licensing.",
      );
    if (ad && s === "hit")
      tips.push(
        "Sponsored content can affect permissions and eligibility for non-commercial exceptions.",
      );
    setResult({ flags, tips });
  }
  return (
    <section id="studio" className="module">
      <h2 className="bar">Upload Your Video! </h2>
      <div className="module-inner">
        <h2>Make your first video</h2>
        <p>
          Bob has filmed a comedy skit. Choose what to works to use in it, then see
          the copyright implications. This is a fictional simulation, not a
          legal determination or a real uploaded video.
        </p>
        <div className="studio">
          <div>
            <label htmlFor="sound">1. Pick your background track</label>
            <select
              id="sound"
              value={sound}
              onChange={(e) => setSound(e.target.value)}
            >
              <option value="original">
                My own original recording or composition
              </option>
              <option value="hit">
                A viral popular hit song (no permission)
              </option>
              <option value="app">A track from TikTok's in-app library offering</option>
            </select>
            <label htmlFor="clip">2. Add a clip</label>
            <select
              id="clip"
              value={clip}
              onChange={(e) => setClip(e.target.value)}
            >
              <option value="own">My original recorded footage</option>
              <option value="parody">
                A script used to parody the original
              </option>
              <option value="movie">A movie clip just for the vibe</option>
            </select>
            <label htmlFor="destination">3. Choose your platform</label>
            <select
              id="destination"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            >
              <option value="youtube">YouTube</option>
              <option value="tiktok">TikTok</option>
              <option value="both">Both platforms</option>
            </select>
            <label className="check">
              <input
                type="checkbox"
                id="sponsored"
                checked={sponsored}
                onChange={(e) => setSponsored(e.target.checked)}
              />{" "}
              This is a sponsored / promotional skit
            </label>
            <button className="gold" id="simulate" onClick={simulate}>
              ↑ Simulate upload
            </button>
          </div>
          <div id="studio-result" className="studio-result" role="status">
            {result ? (
              <>
                <b>
                  {result.flags.length
                    ? "⚠ Review before uploading"
                    : "✓ Fewer obvious copyright concerns"}
                </b>
                <ul>
                  {[...result.flags, ...result.tips].map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <p>
                  Even a legally permitted use can trigger platform enforcement.
                  This is educational guidance, not grounds for copyright clearance.
                </p>
              </>
            ) : (
              <>
                <b>Ready to upload?</b>
                <p>
                  Your results will appear here. No file is uploaded or shared.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
