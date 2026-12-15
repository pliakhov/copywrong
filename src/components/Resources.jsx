import React, { useState } from "react";

export default function Resources() {
  const [checks, setChecks] = useState(Array(5).fill(false));
  function print() {
    document.body.classList.add("print-checklist");
    try {
      window.print();
    } finally {
      document.body.classList.remove("print-checklist");
    }
  }
  return (
    <section id="resources" className="module">
      <h2 className="bar">Creator Copyright Survival checklist </h2>
      <div className="module-inner">
        <div id="checklist">
          <label>
            <input
              type="checkbox"
              checked={checks[0]}
              onChange={(e) =>
                setChecks((old) =>
                  old.map((v, i) => (i === 0 ? e.target.checked : v)),
                )
              }
            />{" "}
            I know who owns the copyright of the material or work I am using.
          </label>
          <label>
            <input
              type="checkbox"
              checked={checks[1]}
              onChange={(e) =>
                setChecks((old) =>
                  old.map((v, i) => (i === 1 ? e.target.checked : v)),
                )
              }
            />{" "}
            I checked whether I have permission, a license or an applicable
            exception.
          </label>
          <label>
            <input
              type="checkbox"
              checked={checks[2]}
              onChange={(e) =>
                setChecks((old) =>
                  old.map((v, i) => (i === 2 ? e.target.checked : v)),
                )
              }
            />{" "}
            I checked the song/audio rights for each platform and sponsored/promotional use.
          </label>
          <label>
            <input
              type="checkbox"
              checked={checks[3]}
              onChange={(e) =>
                setChecks((old) =>
                  old.map((v, i) => (i === 3 ? e.target.checked : v)),
                )
              }
            />{" "}
            I included any required attributions and saved proof of permissions.
          </label>
          <label>
            <input
              type="checkbox"
              checked={checks[4]}
              onChange={(e) =>
                setChecks((old) =>
                  old.map((v, i) => (i === 4 ? e.target.checked : v)),
                )
              }
            />{" "}
            I do know how to respond if a copyright claim or muted sound appears.
          </label>
        </div>
        <p id="check-count">{checks.filter(Boolean).length} of 5 complete</p>
        <h3>Sources and further reading</h3>
        <p>
          Numbered links throughout this toolkit correspond to the sources
          below. 
        </p>
        <ol className="sources">
          <li id="s1">
            <a href="https://laws-lois.justice.gc.ca/eng/acts/C-42/FullText.html">
              Copyright Act, R.S.C. 1985, c. C-42.
            </a>{" "}
            See ss. 3, 6, 9, 11.1, 13, 29–29.2 and 29.21.
          </li>
          <li id="s2">
            <a href="https://www.ualberta.ca/en/copyright/intro-to-copyright-law/fair-dealing/factors.html">
              University of Alberta. Fair dealing factors.
            </a>{" "}
            Explains the six fair use dealing factors from the case CCH Canadian Ltd. v. Law Society of
            Upper Canada.
          </li>
          <li id="s3">
            <a href="https://support.google.com/youtube/answer/6013276">
              YouTube Help. For learning about copyright claims.
            </a>
          </li>
          <li id="s4">
            <a href="https://support.google.com/youtube/answer/2797454">
              YouTube Help. For disputing copyright claims.
            </a>
          </li>
          <li id="s5">
            <a href="https://support.google.com/youtube/answer/13053317">
              YouTube Help. For YouTube Shorts.
            </a>{" "}
          </li>
          <li id="s6">
            <a href="https://support.tiktok.com/en/log-in-troubleshoot/troubleshooting/a-sound-i-added-to-tiktok-was-removed">
              TikTok Help Center. A sound I added to TikTok was removed.
            </a>
          </li>
          <li id="s7">
            <a href="https://support.tiktok.com/en/business-and-creator/creator-and-business-accounts/commercial-use-of-music-on-tiktok">
              TikTok Help Center. Commercial use of music on TikTok.
            </a>
          </li>
          <li id="s8">
            <a href="https://creativecommons.org/cc-licenses/">
              For the different types of Creative Commons Licenses
            </a>{" "}
            License types and conditions.
          </li>
          <li id="s9">
            Kaye, D. B. V., &amp; Gray, J. E. (2021).{" "}
            <a href="https://doi.org/10.1177/20563051211036940">
              Copyright gossip: Exploring copyright opinions, theories, and
              strategies on YouTube.
            </a>{" "}
            
          </li>
          <li id="s10">
            Reuters. (2024, February 27).{" "}
            <a href="https://www.reuters.com/technology/tiktok-begins-removing-universal-music-publishing-content-after-deal-stalemate-2024-02-27/">
              TikTok begins removing Universal Music Publishing content after
              the deal stalemate.
            </a>
          </li>
          <li id="s11">
            TikTok. (2024, May 2).{" "}
            <a href="https://newsroom.tiktok.com/universal-music-group-and-tiktok-announce-new-licensing-agreement?lang=en">
              Universal Music Group and TikTok announce a new licensing agreement and renegotiation.
            </a>
          </li>
          <li id="s12">
            Kaye, D. B. V., Rodriguez, A., Langton, K., &amp; Wikström, P.
            (2021).{" "}
            <a href="https://ijoc.org/index.php/ijoc/article/view/14544">
              You made this? I made this: Practices of authorship and
              (mis)attribution on TikTok.
            </a>{" "}
            <i>International Journal of Communication, 15.</i>
          </li>
          <li id="s13">
            Jenkins, J. (2024).{" "}
            <a href="https://cspd.law.duke.edu/mickey/">
              Details on Steamboat Willie and Mickey, Disney, and the public domain, copyright expiry & the public domain.
            </a>
          </li>
          <li id="s14">
            Bollati, E. (2024, January 11).{" "}
            <a href="https://www.dexerto.com/tv-movies/disney-still-sending-copyright-claims-for-steamboat-willie-on-youtube-2470257/">
              Disney still sending copyright claims for Steamboat Willie on
              YouTube.
            </a>{" "}
            <i>Dexerto.</i>
          </li>
          <li id="s15">
            Leow, M. (2024, January 5).{" "}
            <a href="https://designtaxi.com/news/426059/Steamboat-Willie-Video-Demonetized-On-YouTube-For-Violating-Copyright/">
              ‘Steamboat Willie’ video demonetized on YouTube for violating
              copyright.
            </a>{" "}
            <i>DesignTAXI.</i>
          </li>
          <li id="s16">
            YouTube Help. (n.d.).{" "}
            <a href="https://support.google.com/youtube/answer/2797370">
              How Content ID works.
            </a>
          </li>
          <li id="s17">
            Canadian Intellectual Property Office.{" "}
            <a href="https://ised-isde.canada.ca/site/canadian-intellectual-property-office/en/guide-copyright">
              A guide to copyright.
            </a>{" "}
          </li>
          <li id="s18">
            U.S. Copyright Office. (n.d.).{" "}
            <a href="https://www.copyright.gov/help/faq/faq-duration.html">
              How long does copyright protection last? (U.S. Copyright Office FAQ)
            </a>
          </li>
          <li id="s19">
            Bain, P., &amp; Everage, K. (2024, February 29).{" "}
            <a href="https://intellectualproperty.dwlaw.com/2024/02/29/free-mickey-dont-be-goofy/">
              Free Mickey? (Don't be Goofy).
            </a>{" "}
            Dickinson Wright IP Blog. Canadian and U.S. character copyright
            discussion.
          </li>
          <li id="s20">
            Murray, L. J., &amp; Trosow, S. E. (2013).{" "}
            <i>Canadian copyright: A citizen's guide</i> (2nd ed.). Between the
            Lines.{" "}
          </li>
          <li id="s21">
            U.S. Copyright Office. (n.d.).{" "}
            <a href="https://www.copyright.gov/history/copyright-exhibit/lifecycle/">
              The lifecycle of copyright.
            </a>
          </li>
        </ol>
      </div>
    </section>
  );
}
