export const projects = [
  {
    name: "ClawCode",
    type: "CLI coding agent",
    color: "#b3c780",
    headline: "Who gets the last word when an agent writes code?",
    intro:
      "I wanted an agent that could work on a codebase while leaving every file change up to me.",
    story:
      "I built ClawCode as a command-line tool and published it on npm as clawcode-cli. Ask explains the code, Plan breaks down a task, and Agent proposes edits. The changes wait for review before they reach a file.",
    detail:
      "Away from my keyboard, I can control the agent and approve or reject a staged change through Telegram.",
    tech: "Bun · TypeScript · OpenRouter SDK · Telegraf",
    url: "https://www.npmjs.com/package/clawcode-cli",
    repo: "ClawCode",
  },
  {
    name: "Secretly",
    type: "GitHub secret scanner",
    color: "#f8c844",
    headline: "The API key that survived a delete.",
    intro:
      "Removing a key from the latest version of a file can leave a readable copy in an earlier commit.",
    story:
      "I built Secretly to scan your own public GitHub repositories and their history. It locates exposed credentials, masks the sensitive part and shows which file and commit need attention.",
    detail:
      "The report guides you through revoking the exposed key, removing it from history and scanning again to verify the cleanup.",
    tech: "Next.js · PostgreSQL · Drizzle ORM · Gitleaks",
    url: "https://secretly.wariscodes.com/",
    repo: "Secretly",
  },
  {
    name: "Greetly",
    type: "Bilingual voice agent",
    color: "#f59572",
    headline: "A conversation in two languages.",
    intro:
      "People should be able to ask a question in Urdu or English without typing it into a form.",
    story:
      "I built Greetly to listen and reply aloud. Groq Whisper turns speech into text. The language model uses the conversation to prepare an answer, then text-to-speech turns that answer back into audio.",
    detail:
      "I’m now extending Greetly to restaurant tables. The idea is to scan a QR code, ask about the menu and place an order by voice.",
    tech: "Groq Whisper · Gemini API · WebSockets · Text-to-speech",
    url: "",
    repo: "",
  },
  {
    name: "FlickZone",
    type: "Video streaming platform",
    color: "#e4a9a1",
    headline: "What happens before you hit play?",
    intro:
      "I wanted to build the full path from signing in to finding the right moment in a video.",
    story:
      "I built a streaming platform with a React interface, a custom player and an Express API. JWT authentication handles signed-in requests, and MongoDB holds the application data.",
    detail:
      "Building my own playback controls meant keeping the play button, the timeline and the video in sync, even when the viewer jumps ahead.",
    tech: "React · Node.js · Express · MongoDB · JWT · Tailwind CSS",
    url: "https://flickzone-gamma.vercel.app/",
    repo: "FlickZone",
  },
];
export const profile = "https://github.com/MuhammadWaris-55";
export const email = "bwaris439@gmail.com";
