import React, { useState } from "react";

const options = [
  "Yes. Content ID has determined that I broke the law.",
  "No. An automated claim is not a legal determination of infringement.",
  "Yes. All old movies are still copyrighted.",
];
export default function BakerCase() {
  const [answer, setAnswer] = useState(null);
  return (
    <article id="baker-case" className="baker-case">
      <div className="case">
        <div
          className="case-art baker-art"
          aria-label="Illustrated film title card"
        >
          <span className="film-year">1928 • Animated short</span>
          <strong>
            STEAMBOAT
            <br />
            WILLIE
          </strong>
          <span className="film-alert">!COPYRIGHT CLAIMED</span>
        </div>
        <div>
          <h2>Automated copyright claim vs. illegal copyright infringement</h2>
          <p>
            <b>The case of Brock Baker (2024)</b>
          </p>
          <p>
            A comedic dubbed work. A public domain remake/cartoon in the United States. Two
            copyright claims. What happens when a creator's video encounters YouTube's
            automated copyright enforcement?
          </p>
        </div>
      </div>
      <h3>So what happened?</h3>
      <ol className="baker-timeline">
        <li>
          <b>January 1, 2024:</b> The original 1928 <i>Steamboat Willie</i>{" "}
          enters the U.S. public domain after 95 years of copyright protection.{" "}
          <a className="ref" href="#s13">
            [13]
          </a>
        </li>
        <li>
          <b>January 4, 2024:</b> YouTuber Brock Baker posts a comedic dub of the 
          cartoon.
        </li>
        <li>
          <b>January 4, 2024:</b> Baker reports a Content ID claim from Disney. Widespread media
          coverage illustrates demonetization and restrictions on viewing Baker's video in some
          countries.{" "}
          <a className="ref" href="#s14">
            [14]
          </a>{" "}
          <a className="ref" href="#s15">
            [15]
          </a>
        </li>
        <li>
          <b>By January 11th, 2024:</b> Disney's claim and a another music claim from
          Universal Music Group have been released.{" "}
          <a className="ref" href="#s14">
            [14]
          </a>
        </li>
      </ol>
      <h3>Why does the country matter?</h3>
      <p>
        Copyright expires at different times in different countries. Entering
        the public domain in the United States does not automatically make the
        work free to reuse everywhere.
      </p>
      <div className="term-grid">
        <div>
          <h3>Canada</h3>
          <strong>Life + 70 years</strong>
          <p>
            For most works, protection lasts through the year of the
            author's death plus 70 calendar years. For joint works, the last
            surviving author usually determines the copyright term. On December 30,
            2022, Canada extended its general term from life + 50 to life + 70
            without restoring expired copyrights.{" "}
            <a className="ref" href="#s17">
              [17]
            </a>{" "}
            <a className="ref" href="#s1">
              [1]
            </a>
          </p>
        </div>
        <div>
          <h3>United States</h3>
          <strong>Life + 70 years</strong>
          <p>
            Generally applies to individually authored works created from 1978
            onward. Works made for hire and anonymous or pseudonymous works
            generally receive 95 years from their publication or 120 years from
            creation, whichever ends first. Older works follow different rules.
            Lots of historically published works are protected for up to 95 years.{" "}
            <a className="ref" href="#s18">
              [18]
            </a>
          </p>
        </div>
      </div>
      <p>
        <b>U.S. historical context:</b> The 1909 law allowed up to 56 years of
        protection with renewal. Later legislation changed the term for
        qualifying older works to 75 years and finally 95 years. This is why the
        1928 film had not entered the U.S. public domain until 2024.{" "}
        <a className="ref" href="#s21">
          [21]
        </a>{" "}
        <a className="ref" href="#s13">
          [13]
        </a>
      </p>
      <p>
        <b>Example:</b> Under Canada's general term, a work by an author who
        died in 1971 would probably enter the public domain on January 1,
        2022; a work by an author who died in 1972 would enter on
        January 1, 2043. Alothugh, special rules apply to some films, recordings and other
        works.
      </p>
      <p>
        Canadian legal obsevations dates the public domain status of the earlier
        Mickey and Minnie character designs to 2022. However, that is not a determination
        about every component of the complete film. It's important to check the particular
        version, soundtrack, jurisdiction and any other rights, including
        trademarks.{" "}
        <a className="ref" href="#s19">
          [19]
        </a>{" "}
        <a className="ref" href="#s13">
          [13]
        </a>
      </p>
      <h3>What can we learn from this?</h3>
      <div className="callout">
        <b>
          An automated copyright claim does not necessarily establish copyright
          infringement.
        </b>
        <p>
          Content ID checks uploads against reference files. A match may trigger
          a claim that blocks, monetizes or tracks the video, sometimes
          differently by country and jurisdiction. Matching content is not the same as deciding
          whether its use is legal. Neither does the release of a claim constitute
          a legally binding court ruling.{" "}
          <a className="ref" href="#s16">
            [16]
          </a>
        </p>
      </div>
      <p>
        <b>Clearance culture:</b> Authors Murray and Trosow, (2013) discuss how private
        third-parties or platforms may require permissions to manage legal risk. Their
        concept offers a way to think about how platform enforcement can place
        additional burdens on creators, even when a use is legally
        permitted.{" "}
        <a className="ref" href="#s20">
          [20]
        </a>
      </p>
      <div className="baker-question">
        <h3>Put yourself in Brock Baker's shoes!</h3>
        <p>
          You create a comedy sketch using a film or video that is in the public domain in
          your country. You receive a Content ID claim. Does that
          mean your content infringed copyright?
        </p>
        <div role="group" aria-label="Case study question">
          {options.map((option, i) => (
            <button
              key={option}
              className={
                "quiz-option" +
                (answer === i ? (i === 1 ? " correct" : " wrong") : "")
              }
              aria-pressed={answer === i}
              onClick={() => setAnswer(i)}
            >
              {option}
            </button>
          ))}
        </div>
        {answer !== null && (
          <div className="feedback" role="status">
            <b>{answer === 1 ? "Correct!" : "Not quite!"}</b>
            <p>
              A claim is not a court decision. Check which material was
              matched, the claimant, the applicable jurisdiction and your rights.
              If you have valid grounds, you can consider disputing the claim. A
              dispute may escalate to a removal request, so review YouTube's listed
              guidance first. <a href="#s4">[4]</a>
            </p>
            <button onClick={() => setAnswer(null)}>Try again</button>
          </div>
        )}
      </div>
      <details>
        <summary>Case study references</summary>
        <p>
          Read the sources behind this story: <a href="#s13">Jenkins (2024)</a>,{" "}
          <a href="#s14">Bollati (2024)</a>, <a href="#s15">Leow (2024)</a>,{" "}
          <a href="#s16">YouTube Help</a>,{" "}
          <a href="#s17">Canadian Intellectual Property Office</a>,{" "}
          <a href="#s18">U.S. Copyright Office</a>,{" "}
          <a href="#s19">Bain &amp; Everage (2024)</a>, and{" "}
          <a href="#s20">Murray &amp; Trosow (2013)</a>. Full references are in
          the survival guide below.
        </p>
      </details>
    </article>
  );
}
