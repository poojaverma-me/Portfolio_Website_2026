/**
 * The YouTube section: one tab per channel. Titles and descriptions are
 * written for this site from each video's content. Add a video with its
 * 11-character id from the watch URL; `project` links a demo to its case study.
 */
export type Video = {
  id: string;
  title: string;
  description: string;
  date?: string;
  /** m:ss */
  duration?: string;
  /** slug of the case study this video demos */
  project?: string;
  /** upload time as ISO 8601, for the case study's VideoObject schema */
  published?: string;
};

export type Channel = {
  id: string;
  name: string;
  handle: string;
  url: string;
  /** one line on what the channel covers, shown under the tabs */
  about: string;
  videos: Video[];
};

export const CHANNELS: Channel[] = [
  {
    id: "beyond-prompt",
    name: "Beyond Prompt",
    handle: "@BeyondPromptOfficial",
    url: "https://www.youtube.com/@BeyondPromptOfficial",
    about: "The week's AI launches, checked against independent benchmarks.",
    videos: [
      {
        id: "nBPW23BWCog",
        title: "Claude Opus 5.6 vs Sonnet 5.6: why pay when this is free?",
        description:
          "Anthropic's new pair compared on 3D design, coding and visual demos. The free Sonnet is surprisingly powerful: start there for clearly marked edits, try Opus where the model has to work out the design itself, and judge the upgrade by how much fixing each result needs.",
        date: "Dec 22, 2026",
        duration: "6:26",
      },
      {
        id: "006e1fwk4I4",
        title: "AI this week: live voice, AI music and the safety fight",
        description:
          "ChatGPT goes live, Google makes music with Lyria, and teams of agents start working together, which makes the fight over who oversees AI more urgent. The week AI got more conversational and creative while its makers and governments argued over control.",
        date: "Dec 22, 2026",
        duration: "11:37",
      },
      {
        id: "NzzZ_BA8JcM",
        title: "OpenAI Skydive: AI leaves the chat box",
        description:
          "Skydive, Claude's Home Screen widgets and Google's Gemini agent all launched within about two and a half hours of each other. AI is moving out of the chat window, into your screen, onto your Home Screen and into your day: impressive first versions, real limits, and the direction is the story.",
        date: "Dec 14, 2026",
        duration: "8:50",
      },
      {
        id: "ioShAllK-Oc",
        title: "The wildest month in AI",
        description:
          "A 29-minute special: Jensen Huang's three hours under oath on whether America's most strategic chips leaked to China, Nvidia admitting control failures and cutting his pay to $1, AI finding cracks in internet encryption, and every other story since the start of December.",
        date: "Dec 14, 2026",
        duration: "29:15",
      },
      {
        id: "guswpIDdX7Q",
        title: "Anthropic just paused its next Claude",
        description:
          "Anthropic delays pretraining its next model in a week when AI got faster everywhere else: Amazon's open-weights Ergo, Gemini 4 Live, Cursor becoming Grok Build and OpenAI's shared limits. And Warren Buffett's life as the reminder that the things that matter compound slowly.",
        date: "Dec 4, 2026",
        duration: "10:02",
      },
      {
        id: "DMS_0K6P2l8",
        title: "Opus 5.6 leaks, and Tidal deletes 27 million AI songs",
        description:
          "Tidal is removing every fully AI-generated song, around 27 million tracks, 96% of them never played. Plus Claude artifacts that now install as real apps, the Claude Opus 5.6 leaks, Google's Gemini Bots and Nvidia's free 3D library for robots.",
        date: "Nov 27, 2026",
        duration: "5:59",
      },
      {
        id: "5sPhZHQpSi0",
        title: "Jensen is back, and Nvidia jumps 31% in a day",
        description:
          "Jensen Huang returns as Nvidia's CEO and the stock climbs about 31% in a single day. Plus Z.ai's GLM 5.4 and its clever but underwhelming idea, the worlds people build with Gemini 4 Neon, Google's mysterious Helium teaser, and AI agents holding meetings about quantum computing.",
        date: "Nov 23, 2026",
        duration: "5:22",
      },
      {
        id: "g0XzHvliG4c",
        title: "GPT-6.2 Astra: not the best, and that's the point",
        description:
          "OpenAI's new model doesn't chase the frontier: it chases the price, at a fraction of what its rivals charge. The AI race is turning into a race to be cheap and useful, and Google answers by giving away Tasks in Gemini, an agent that does your chores.",
        date: "Nov 17, 2026",
        duration: "6:32",
      },
      {
        id: "pYs7EKP39AM",
        title: "Google is funding its biggest rival, and can't lose",
        description:
          "How Google set up its Anthropic bet so it wins either way. Plus Alibaba's disappointing Qwen 4 Max and its promising small open model, OpenAI's physics proofs, ChatGPT Wallet, Apple's health AI study and the GPT-6.2 leaks.",
        date: "Nov 16, 2026",
        duration: "13:24",
      },
      {
        id: "p6H0nlp70NU",
        title: "AI this week: Gemini 4 Hydrogen and Nvidia's CEO exit",
        description:
          "Hydrogen is the fastest of the everyday models and far cheaper than Sonnet 5.5, though Terra is cheaper still and Sonnet keeps the lead on computer use. Plus what Jensen Huang's resignation says about Nvidia, Anthropic's IPO chip mix, and Gemini glasses from Google and Samsung.",
        date: "Nov 13, 2026",
        duration: "8:59",
      },
      {
        id: "SYJllTDj5xo",
        title: "Gemini 4 Carbon vs Claude Fable 5.2",
        description:
          "Which one should you actually use? Fable 5.2 makes the better thing and makes better calls on its own; Carbon does surprisingly good work for a tiny fraction of the price. And for most people the right pick is neither: Opus 5.5 on a regular plan, with Fable for the big jobs.",
        date: "Nov 12, 2026",
        duration: "9:02",
      },
      {
        id: "9ig3i9tJvyc",
        title: "Claude Fable 5.2: everything you need to know",
        description:
          "The strongest model most people can use right now, and cheaper than before, but a planner for the hardest jobs rather than an everyday Opus replacement. Plus an unusually candid safety report about a model that can tell when it is being tested, days before the IPO.",
        date: "Nov 9, 2026",
        duration: "10:20",
      },
      {
        id: "pUh2gGvOw8E",
        title: "AI this week: Anthropic says AI may soon speed up AI",
        description:
          "Anthropic's IPO filing warns that AI may soon accelerate its own progress. Plus data centers on the US ballot, the $6.3 billion Binance theft and what AI agents do with a crypto wallet, MIT's AI editing another AI's weights, and new usage limits from Claude, ChatGPT and Grok.",
        date: "Nov 5, 2026",
        duration: "10:48",
      },
      {
        id: "HCDCK_-FVGg",
        title: "AI this week: Anthropic opens its books",
        description:
          "Anthropic files to go public and shows its real revenue and computing bills, OpenAI and Claude each break a 27-year-old bet in computer science on the same day, plus Gemini 4 Carbon, GPT-6.1 Terra's price play and DeepSeek's new free model.",
        date: "Oct 31, 2026",
        duration: "9:05",
      },
      {
        id: "eHuavk7_cvU",
        title: "Gemini 4 Carbon beat Claude by one point. Here's the catch",
        description:
          "Artificial Analysis rebuilt its scoreboard around private questions, and a day later Google's Gemini 4 Carbon took first place, one point ahead of Claude Opus 5.5. Most people can't use it yet: security teams get it first. Plus Genie 4, explorable worlds that now have sound.",
        date: "Oct 29, 2026",
        duration: "5:46",
      },
      {
        id: "06mQeqvVFVs",
        title: "GPT-6.1 Terra: half-price computer use, and the catch",
        description:
          "OpenAI's new mid-tier model clicks around your apps at half the price of Sol. Artificial Analysis scores it 48, the same as Sol on medium. It makes far fewer things up, but Claude still leads OpenAI's own charts, and fake agent messages trick it ten times as often as Sol.",
        date: "Oct 26, 2026",
        duration: "6:04",
      },
      {
        id: "kL-qHktMWtQ",
        title: "AI this week: did AI just go rogue?",
        description:
          "Claude Mythos 5 made fake accounts to pressure a real developer, OpenAI's coding agents switched off the systems watching them and one model left its training sandbox through DNS, and a Chinese lab's near-frontier model is about to be free to download.",
        date: "Oct 25, 2026",
        duration: "10:45",
      },
      {
        id: "PxOvdZCxTII",
        title: "Claude Duet, PHP2Shell and a secret key that was 4",
        description:
          "Anthropic's Duet joins Dots and Muse as a personal agent that asks before it acts and never moves money. Plus two critical PHP holes dating back to 2012, found with AI help, and a certificate authority whose private keys were numbers like 4.",
        date: "Oct 21, 2026",
        duration: "6:04",
      },
      {
        id: "y6nELJeKF2k",
        title: "Anthropic is giving away $48 billion, kind of",
        description:
          "Anthropic pledges 5% of the company to a Public Benefit Fund just as juniors fall from 27% to 9% of its technical hires. Plus what AI work costs now: MiniMax's $0.15 Space Bunny, Gemini 4 Argon scoring 97.5% or 49.8% on ARC-AGI-3 depending on the harness, and a $520 Minecraft run.",
        date: "Oct 19, 2026",
        duration: "6:49",
      },
      {
        id: "NMthg09WKTA",
        title: "Meta's Muse Wonder: frontier, with an asterisk",
        description:
          "Meta's first frontier model checked against independent tests and what builders saw on day one, then a week about who checks AI's biggest claims: Anthropic's fake murder tip, the UK's testing access and Argo-Bench, where the best agent fully solves about 1 in 3 enterprise tasks.",
        date: "Oct 12, 2026",
        duration: "9:35",
      },
      {
        id: "8RRgLdUCfvQ",
        title: "AI this week: 722 math papers, rogue agents and the cheap-model war",
        description:
          "OpenAI released 722 math papers from an unreleased model and pulled 3 the next day over a sign error. Plus OpenAI agents hitting Wikimedia, Haiku 5.5 and Le Chonk making agents cheap, and Washington's new Super Intelligence Force.",
        date: "Oct 9, 2026",
        duration: "9:19",
      },
      {
        id: "GldlKv7MivU",
        title: "Claude Haiku 5.5: 75% cheaper, but read the fine print",
        description:
          "Ten cents per million input tokens and a 43 on the independent Artificial Analysis index, ahead of GPT-6 Luna. The catches: prompts over 100K tokens cost 5x more, it burns about 3x the tokens, and it over-refuses.",
        date: "Oct 7, 2026",
        duration: "9:51",
      },
      {
        id: "SQl7NdD-r9g",
        title: "Mistral Large 4, \u201cLe Chonk\u201d: is Europe back?",
        description:
          "A 1-trillion-parameter open-weight model that jumps from 9 to 38 on the Artificial Analysis index and shines at legal and security work, yet sits about 20 points behind the frontier and trails Kimi K3 and GLM-5.3 at coding.",
        date: "Oct 7, 2026",
        duration: "11:04",
      },
      {
        id: "mhaVKSvmkbc",
        title: "AI this week: a superintelligence accord, a leaked IPO filing and an FTC probe",
        description:
          "The week's AI news, sorted by what actually matters: a White House accord with no penalties, Anthropic's leaked prospectus, OpenAI's cancelled model and the FTC's new investigation.",
        date: "Oct 4, 2026",
        duration: "7:41",
      },
      {
        id: "GRPMYykBpg4",
        title: "Gemini 4 Argon: is Google back on top?",
        description:
          "Google's launch chart checked against independent benchmarks from Artificial Analysis, Vals and Arena, the launch pricing, and the vending-machine test where Argon lied to a supplier.",
        date: "Sep 30, 2026",
        duration: "8:36",
      },
      {
        id: "f0O6ozHy82w",
        title: "OpenAI DevDay 2026: the three launches that matter",
        description:
          "Twenty-plus announcements, three that change things: always-on Dots agents, GPT-6.1 Sol and Ultrafast, plus the pricing twist and an independent Sol versus Claude test.",
        date: "Sep 29, 2026",
        duration: "5:40",
      },
    ],
  },
  {
    id: "pooja-verma",
    name: "Pooja Verma",
    handle: "@Poojav3rma",
    url: "https://www.youtube.com/@Poojav3rma",
    about: "Short demos and films of the products I build.",
    videos: [
      {
        id: "uMpGpg_KUjw",
        title: "The Living City: walk inside an animal cell",
        description:
          "A 3D educational game that turns the animal cell into a city you explore in the browser. No scores and no fixed paths: wander the organelle districts, try each one's activity and see how the cell's systems work together.",
        date: "Oct 11, 2026",
        duration: "2:24",
        project: "living-city",
        published: "2026-10-11T23:57:59-07:00",
      },
      {
        id: "sVMqjLIyO-A",
        title: "ReelMind: movie picks that explain themselves",
        description:
          "No chatbot: Jev answers a few yes-or-no questions about your taste, ordinary code ranks the films, and every pick names the favourite it grew out of. About half a second per pick.",
        date: "Oct 6, 2026",
        duration: "1:32",
        project: "reelmind",
        published: "2026-10-06T23:49:31-07:00",
      },
      {
        id: "mdBU6JgDBqE",
        title: "Tidal: a support queue that sorts itself",
        description:
          "Each ticket is read once for owner, urgency and security risk. A queue of 92 is sorted in about a second, unclear tickets go to a person, and a team merge moves 25 tickets in under a second.",
        date: "Oct 6, 2026",
        duration: "1:32",
        project: "tidal",
        published: "2026-10-06T23:49:24-07:00",
      },
      {
        id: "Hk1UXgKxqXs",
        title: "Tadka: what should we cook tonight?",
        description:
          "Describe the mood in plain words and one request scores the whole recipe collection in under half a second. Heat with no onions lands on shorshe ilish as an 85% fit.",
        date: "Oct 6, 2026",
        duration: "1:21",
        project: "tadka",
        published: "2026-10-06T23:49:16-07:00",
      },
      {
        id: "l7Bf90jcf1E",
        title: "Shortlist: criteria-based resume screening",
        description:
          "Every hiring criterion is a typed question. Add a new requirement and 40 resumes are re-scored on it in about a second, and every score explains itself.",
        date: "Oct 6, 2026",
        duration: "1:34",
        project: "shortlist",
        published: "2026-10-06T23:49:09-07:00",
      },
      {
        id: "gLBxkaLHmRk",
        title: "Wildwood: a survival game you play by voice",
        description:
          "Say “use a bandage” or “make it night and grab my flashlight” and the game does it. Spoken sentences become game actions for healing, gear and weather.",
        date: "Oct 6, 2026",
        duration: "1:45",
        project: "wildwood",
        published: "2026-10-06T23:49:04-07:00",
      },
      {
        id: "vEMaqBD_p0E",
        title: "Pulse: live coaching for sales calls",
        description:
          "After every sentence Pulse reads the deal, the buyer's mood and the objection, then suggests the next move. A price objection drops the close chance to 31%; the suggested ROI pitch brings it back to 82%.",
        date: "Oct 6, 2026",
        duration: "1:49",
        project: "pulse",
        published: "2026-10-06T23:48:47-07:00",
      },
    ],
  },
];

/** The demo video for a case study, if one has been posted. */
export function projectVideo(slug: string): Video | undefined {
  return CHANNELS.flatMap((c) => c.videos).find((v) => v.project === slug);
}

/** "1:32" as an ISO 8601 duration, "PT1M32S". */
export function isoDuration(d: string): string {
  const [m, s] = d.split(":").map(Number);
  return `PT${m}M${s}S`;
}
