export const lessons = [
  {
    title: "Creating content!",
    cover: "YOUR FIRST VIDEO!",
    sub: "A beginner’s guide to copyright.",
    icon: "▶",
    color: "#385c76",
    desc: "Meet Bob, an aspiring creator who wants to film comedy videos, use popular sounds and post on YouTube and TikTok. Follow along to learn what copyright means for your first video.",
    cards: [
      [
        "Bobs comedy video",
        "Bob wants to create a funny video. A funny script, a camera and a great soundtrack, what could possibly go wrong?",
      ],
      [
        "Bob is a creator and his works have copyright.",
        "Original works like video and scripts can be protected by copyright. But using someone else’s works raise the question of copyright.",
      ],
      [
        "Your mission",
        "Learn copyright rules, check permissions and understand what platforms may do when you publish content.",
      ],
    ],
  },
  {
    title: "Can I use this song?",
    cover: "MUSIC, MEMES & MOVIES!",
    sub: "Copyright basics for video creators.",
    icon: "♫",
    color: "#a94d2b",
    desc: "Find out how music, audio, and clips can involve different copyright rules and permissions. Go to the legal literacy section for further details.",
    cards: [
      [
        "Pick a sound",
        "Music may involve rights in the composition and the recording work. One permission may not cover both works.",
      ],
      [
        "Viral does not mean free to use",
        "A meme or sound being popular does not make it public domain or fair use.",
      ],
      [
        "Look for alternatives",
        "You can make your own music, obtain a suitable license or consider a valid copyright exception.",
      ],
    ],
  },
  {
    title: "Is that Fair Dealing?",
    cover: "IS THIS LEGAL?!",
    sub: "You have rights, too.",
    icon: "§",
    color: "#56723a",
    desc: "Learn how Canadian fair dealing and non-commercial user-generated content exceptions may apply. See sources [1] and [2] in the toolkit.",
    cards: [
      [
        "Parody and satire",
        "Canadian fair dealing law recognizes parody and satire, among other reasons. But it must qualify. ",
      ],
      [
        "Well... it depends.",
        "Think about why you used it, how much of it you used, the alternatives and the other fairness rules.",
      ],
      [
        "Mash-up exception",
        "If you wanted to create a video mashup of two or more works, you are able to. But you must meet all legal conditions(Section 29.21, Copyright Act).",
      ],
    ],
  },
  {
    title: "Meet the copyright robot!",
    cover: "beep boop you have infringed copyright!",
    sub: "How automated copyright platform enforcement works.",
    icon: "⚠",
    color: "#8a3434",
    desc: "Discover how YouTube Content ID and TikTok copyright notices can impact your video. Go to the technological literacy section for further details.",
    cards: [
      [
        "YouTube Content ID",
        "A content match against published reference material can result in content tracking, reduced monetization or content blocking.",
      ],
      [
        "TikTok sounds",
        "A copyright claim may cause a sound to be removed. Copyright decisions can be appealed.",
      ],
      [
        "A copyright match is not a verdict",
        "Platform enforcement does not resolve the legal question. Review the copyright notice and your creator rights before deciding.",
      ],
    ],
  },
  {
    title: "OMG! My sound disappeared!",
    cover: "WHERE DID MY MUSIC GO?",
    sub: "A TikTok case study.",
    icon: "♪",
    color: "#65477b",
    desc: "The 2024 TikTok and Universal Music Group licensing dispute demonstrates why platform permissions matter. See sources [10] and [11].",
    cards: [
      [
        "A licence expires",
        "In early 2024, TikTok began losing access to music associated with Universal Music Group.",
      ],
      [
        "A new agreement",
        "On May 2, 2024, the companies announced a new licensing agreement.",
      ],
      [
        "What about your skit?",
        "If your joke depends on music, a change in access could affect the whole video. Plan for alternatives.",
      ],
    ],
  },
  {
    title: "The creator checklist",
    cover: "KEEP ON CREATING!",
    sub: "Know and check your rights before upload.",
    icon: "★",
    color: "#3a7776",
    desc: "Put your copyright knowledge into practice with the Creator Studio, quiz and checklist.",
    cards: [
      [
        "Plan your content",
        "Recognize and check every song, image, clip or sound you want to use.",
      ],
      [
        "Keep records",
        "Check the license or exception, save permissions and credit material where needed.",
      ],
      [
        "Think before you upload",
        "Check each platforms rules. If you receive a copyright strike/notice, check your available options.",
      ],
    ],
  },
];
export const platformData = {
  youtube: {
    brand: "YouTube Studio",
    alert: "⚠ Copyright claim",
    copy: "Matching music has been identified.",
    info: '<h3>YouTube\'s Content ID</h3><p>Uploads can be checked against uploaded reference works from copyright holders. A match can result in tracking, monetization or blocking. A Content ID claim is usually not a legal claim of copyright infringement. <a class="ref" href="#s3">[3]</a></p><p>Review the claimed material and your rights. You could be able to remove or replace the video, or dispute a copyright claim if you have a qualifying case. <a class="ref" href="#s4">[4]</a></p><p>For YouTube Shorts, music permissions are not a blanket license for all other uses. <a class="ref" href="#s5">[5]</a></p>',
    review:
      "Review the platform's identified material and copyright claimant. Check your records and rights and rules for your use. If you think you have a valid case, pursue a dispute; otherwise you should think about replacing or removing the flagged content.",
  },
  tiktok: {
    brand: "TikTok Creator",
    alert: "⚠ Sound removed",
    copy: "The sound in your skit is unavailable.",
    info: '<h3>TikTok: Sound removal and music permissions</h3><p>TikTok may remove sounds because of copyright issues. Eligible original-sound removals can be appealed; otherwise a replacement sound may be available. <a class="ref" href="#s6">[6]</a></p><p>For promotional posts, TikTok recommends music from its Commercial Music Library because it is pre-cleared for commercial use. Other music requires appropriate rights. <a class="ref" href="#s7">[7]</a></p><p>Check the sound’s permissions for your account and use; do not assume a label of “original sound” proves ownership.</p>',
    review:
      "Check why the sound was removed. If an appeal is offered and you have a valid basis, follow the platform’s procedure. If you cannot appeal, consider replacing the sound.",
  },
};
export const quiz = [
  {
    q: "You use a six seconds of a popular song. Is that automatically allowed?",
    o: [
      "Yes, anything under ten seconds is free.",
      "No. Check permission or a valid exception.",
      "Yes, if you credit the original artist.",
    ],
    a: 1,
    e: "No legal safe duration exists. Attribution alone does not grant permission.",
  },
  {
    q: "You make a parody of an advertisement in Canada. What should you consider?",
    o: [
      "Parody is always infringement.",
      "All comedy is exempt.",
      "Parody may qualify for fair dealing if the use is fair.",
    ],
    a: 2,
    e: "Parody is a recognized purpose, but fairness must also be assessed.",
  },
  {
    q: "You add music in TikTok and want to post the video to YouTube. What now?",
    o: [
      "Check whether the music is authorized for YouTube.",
      "All TikTok music is free everywhere.",
      "Credit TikTok and upload.",
    ],
    a: 0,
    e: "Platform-specific permissions may not transfer to another service.",
  },
  {
    q: "Content ID flags your original music. What does that prove?",
    o: [
      "A court found infringement.",
      "Nothing conclusive about infringement; review and dispute if justified.",
      "Your account is automatically banned.",
    ],
    a: 1,
    e: "A match is a platform action, not a judicial finding. A dispute can escalate, so review your basis.",
  },
  {
    q: "A video is not monetized. Is any remix automatically allowed?",
    o: [
      "Yes.",
      "Only if it goes viral.",
      "No. All conditions of any relevant exception must be met.",
    ],
    a: 2,
    e: "Section 29.21 has several requirements; non-commercial use alone does not suffice.",
  },
];
