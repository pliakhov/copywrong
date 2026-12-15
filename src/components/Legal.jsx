import React, { useState } from "react";

export default function Legal() {
  const [myth, setMyth] = useState("Click a myth to reveal the answer.");
  return (
    <section id="legal" className="module">
      <h2 className="bar">Legal Literacy </h2>
      <div className="module-inner">
        <h2>Can I use that material in my video?</h2>
        <p>
          Copyright protects original expressions, not ideas. You usually need to get permission or get an exception to use another creator's or artist's work. You automatically own the
          own copyright in original works you create, subject to legal exceptions.
          A new video does not automatically give
          you rights to every clip or song used.{" "}
          <a className="ref" href="#s1">
            [1]
          </a>
        </p>
        <div className="three">
          <article>
            <span className="mini-icon">♫</span>
            <h3>Music and audio</h3>
            <p>
              A song's composition and its recording may have separate rules.
              Check the permissions for your use, including monetization.
            </p>
          </article>
          <article>
            <span className="mini-icon">▣</span>
            <h3>Clips and memes</h3>
            <p>
              A popular meme being viral or a movie clip's length being short does not
              automatically qualify it to be free to use or fair use. Think about licensing, if its in the public domain or an another applicable exception (Such as mashups).
            </p>
          </article>
          <article>
            <span className="mini-icon">★</span>
            <h3>Parody and trends</h3>
            <p>
              Ideas and general concepts are not protected in the same way as
              their recorded expression. Recreating someone's original script or
              video can raise issues of copyright infringement.
            </p>
          </article>
        </div>
        <h3>Fair dealing use in Canada</h3>
        <p>
          Sections 29–29.2 of Canada's Copyright Act qualify research, private study, education, parody,
          satire, criticism, review and news reporting. Criticism, review and news reporting have source and attribution
          requirements. Legal fair use in the United States is under a different legal framework, but important to consider.{" "}
          <a className="ref" href="#s1">
            [1]
          </a>
        </p>
        <details>
          <summary>What can make a fair dealing fair? (six factors)</summary>
          <p>
            Think about the purpose, character, amount, available alternatives, the
            nature of the work and the effect on the work. Multiple factors are considered together, as no single factor alone
            decide the answer.{" "}
            <a className="ref" href="#s2">
              [2]
            </a>
          </p>
        </details>
        <details>
          <summary>The Canadian mash-up exception (section 29.21)</summary>
          <p>
            An creator can use existing publicly available material to create
            a new copyrighted work for non-commercial purposes if all statutory
            conditions are met: 1) you must credit the source and named creator where it is
            reasonable, 2) have the reasonable grounds to believe the source is not
            infringing, and  3) avoid large adverse effects on the existing
            work or its market. Non-commercial use of the work 
            alone is not enough.{" "}
            <a className="ref" href="#s1">
              [1]
            </a>
          </p>
        </details>
        <details>
          <summary>Public domain and Creative Commons</summary>
          <p>
            When original material enters the public domain, it is no longer 
            protected by copyright in the jurisdiction, but a newer recording or adapted work could have
            different rights. Creative Commons licenses allow for reuse of the work under the
            conditions of attribution, non-commercial use, or
            no derivative works. You should check the exact license!!{" "}
            <a className="ref" href="#s8">
              [8]
            </a>
          </p>
        </details>
        
      </div>
    </section>
  );
}
