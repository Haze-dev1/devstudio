import type { ReactNode } from "react";

// All site copy lives here. Text in [brackets] is a placeholder still to be filled in.

export const site = {
  name: "Devansh Palsapure",
  domain: "devansh.studio",
  url: "https://www.devansh.studio",
  email: "devanshpalsapure11@gmail.com",
  resume: "/resume.pdf",
  github: "https://github.com/Haze-dev1",
  linkedin: "https://www.linkedin.com/in/devansh-palsapure/",
  x: "https://x.com/Haze_devp",
  role: "Forward Deployed Engineer Intern at eigi.ai, building AI infrastructure.",
  sub: "Co-founder of Daemons Build.",
  nowMonth: "Dec 2026",
};

export const now = [
  {
    title: "Eigi Desktop",
    text: "The agent harness inside Eigi Desktop, now out for everyone.",
    link: { label: "eigi.ai/download", href: "https://eigi.ai/download/" },
  },
  {
    title: "Olympus",
    text: "v0.1.0 passed its security review. Packaging it for release now.",
    link: { label: "Case study", href: "/work/olympus" },
  },
  {
    title: "Open source",
    text: "Pull requests to Omarchy and other tools I use every day.",
    link: { label: "My pull requests", href: "https://github.com/pulls?q=author%3AHaze-dev1+is%3Apr" },
  },
];

export const work = [
  {
    slug: "olympus",
    ctx: "In progress",
    title: "Olympus",
    one: "One YAML file turns a Linux server you own into a connected set of AI agents and coding tools.",
    deep: "A Go CLI. It writes each tool’s own config from one stack.yaml, pins every version in stack.lock, sends secrets over SSH instead of storing them in files, and rolls back automatically if a health check fails.",
    stack: "Go, Docker Compose, SSH",
  },
  {
    slug: "quantlabs",
    ctx: "Raisoni Tech Hackathon 2026",
    title: "QuantLabs",
    one: "Describe a trading strategy in plain English and get a backtest across 2,300+ NSE/BSE stocks.",
    deep: "Event-driven backtester with 11 built-in strategies, a news sentiment pipeline, and a portfolio rebalancer that weighs 10 signals.",
    stack: "Python, FastAPI, React, Gemini",
  },
  {
    slug: "quill-ai",
    ctx: "Live on Firefox Add-ons",
    title: "Quill AI",
    one: "A Firefox extension that fills repetitive forms with AI.",
    deep: "Fills simple fields from a profile built from your resume, and has AI write the long answers like “Why do you want to join us?”",
    stack: "JavaScript, OpenRouter, OCR.Space",
  },
];

export type Role = { role: string; org: string; when: string; impact: string; story?: string; from: string; to?: string };
export const roles: Role[] = [
  { role: "Forward Deployed Engineer Intern", org: "eigi.ai", when: "Sep 2026 to present", from: "2026-09-01", impact: "Building the agent harness in Eigi Desktop. Leading LRN, voice mock interviews and practice for students recruiting into investment banking: built phase one end to end on Next.js and FastAPI. Also building an AI interviewer that runs consulting case practice inside Google Meet.", story: "liking-ai-again" },
  { role: "Co-founder", org: "Daemons Build", when: "Mar 2026 to present", from: "2026-03-01", impact: "An agency that builds MVPs for early-stage founders. I own architecture and delivery, from scoping to launch. Our own product, QuantLabs, started at a hackathon and is now copyrighted." },
  { role: "NLP Pipeline Lead Intern", org: "Win Capital Funds", when: "Mar to Sep 2026", from: "2026-03-01", to: "2026-09-01", impact: "Built Signal Intelligence, which turns financial news into trading signals. Built the backtesting setup that tests every strategy before real money goes in, plus an AI strategy reviewer.", story: "first-internship" },
  { role: "Founder", org: "Formos Studio", when: "2025 to present", from: "2025-01-01", impact: "My lab for privacy-first and crypto-native experiments. Zord started here." },
];

export const awards: [string, string, string][] = [
  ["Blockchain Nexus, IIT Kanpur", "Healthcare records on a blockchain", "1st place"],
  ["Raisoni Tech Hackathon", "Ideaspark", "1st place"],
  ["Smart India Hackathon Expo", "NIRMAN", "3rd place"],
  ["ETHGlobal New Delhi", "Crocengine", "Participant"],
  ["Turbin3 Builder Program", "Zord", "Graduate"],
  ["School of Solana, Season 8", "Solblog", "Graduate"],
  ["Outstanding Tech Performer", "", "2025"],
];

export const archive = [
  { name: "DevDB", what: "Vector search engine with a custom HNSW index", stack: "Rust", ctx: "Major project", url: "/projects/devdb" },
  { name: "Zord", what: "Zero-knowledge KYC on Solana", stack: "Rust, Anchor, Arcium", ctx: "Turbin3, WIP", url: "/projects/zord" },
  { name: "Devfetch", what: "Lists the dev tools on your machine", stack: "Rust", ctx: "Side project", url: "https://devfetch-formos-studio.vercel.app/" },
  { name: "Anchor AMM", what: "Constant-product market maker", stack: "Anchor, Rust", ctx: "Turbin3", url: "https://github.com/Haze-dev1/Anchor_AMM" },
  { name: "Command me", what: "Terminal-style portfolio in the browser", stack: "TypeScript", ctx: "Side project", url: "https://devansh-haze-portfolio.vercel.app/" },
];

export const community: [role: string, org: string, detail: string][] = [
  ["Speaker", "Get On Chain", "Talk on Solana and blockchain fundamentals"],
  ["Sponsorship head", "Hackronyx", "3,500+ registrations"],
  ["Mentor and judge", "Hackgenx", "Mentored teams, judged finals"],
  ["Content and research head", "Commenzy", "Technical research and docs"],
];

export const handbook = {
  title: "The Production Engineering Handbook",
  href: "https://security-book-alpha.vercel.app/",
  text: "An interactive book on production engineering: software, networking, application security, infrastructure and operations. Chapters, diagrams, quizzes and checklists. I made it with an AI model to teach myself security.",
};

// ---------- Case studies (/work) and write-ups (/projects)

export type Box = [label: string, text: ReactNode, ink?: boolean];
export type Page = {
  slug: string;
  kind: "work" | "projects";
  kicker: string;
  title: string;
  lede: string;
  meta: [string, ReactNode][];
  image?: { src: string; alt: string; w: number; h: number };
  summary?: [string, ReactNode][];
  intro?: { title: string; text: ReactNode };
  flow: { title: string; lanes: Box[][]; note?: string };
  rows: { title: string; items: [ReactNode, ReactNode][] }[];
  outro?: { title: string; paras: ReactNode[]; todo?: string[] };
  prev: [string, string];
  next: [string, string];
};

const gh = (href: string, label = "GitHub") => <a href={href}>{label}</a>;

export const pages: Page[] = [
  {
    slug: "olympus",
    kind: "work",
    kicker: "Case study",
    title: "Olympus",
    lede: "One YAML file turns a Linux server you own into a connected set of AI agents and coding tools.",
    meta: [
      ["Role", <>Solo builder. <a href="https://github.com/Haze-dev1/Olympus">PRs welcome</a></>],
      ["Timeline", "Nov 2026 to now"],
      ["Stack", "Go, Docker Compose, SSH, systemd"],
      ["Links", gh("https://github.com/Haze-dev1/Olympus")],
    ],
    summary: [
      ["Problem", "Every AI tool installs differently, wants its own config format and port, and ends up with API keys pasted into plain-text files."],
      ["What I built", <><b>olym</b>, a Go CLI. Describe the stack once in stack.yaml; it writes each tool’s own config, pins every version, and deploys over SSH.</>],
      ["Status", "v0.1.0 is prepared and passed a pre-release security review with no critical or high findings. 11 tool recipes. Packaging is next."],
    ],
    flow: {
      title: "How it works",
      lanes: [
        [["you write", "stack.yaml + stack.lock"], ["olym renders", "compose.yaml, tool configs, manifest"], ["locally", "No secrets, no server needed"]],
        [["olym apply", "Uploads content-addressed files"], ["secrets", "Streamed over SSH into 0600 files"], ["server", "Activator runs via systemd-run", true], ["checks", "Health check fails → auto rollback"]],
      ],
      note: "Rendering is deterministic: the same stack.yaml and stack.lock give the same versions on any server.",
    },
    rows: [
      {
        title: "Decisions",
        items: [
          ["Define integrations once", "MCP servers and skills are declared once at the top of stack.yaml, then translated into each tool’s native format: Codex’s config.toml, Claude Code’s .mcp.json, OpenCode’s opencode.json, and others."],
          ["Secrets never touch a file I render", "Keys go over SSH stdin straight into per-tool files only that tool can read. Nothing secret lands in configs, the lock file or logs."],
          ["Private by default", "Ports bind to 127.0.0.1, and chat channels refuse to start without an allow-list."],
          ["Recipes, not code", "Adding a tool means writing one recipe.yaml. The Go core doesn’t change."],
          ["Safe to re-run", "apply only restarts tools whose config or secrets changed, and olym rollback undoes any deploy."],
        ],
      },
      { title: "Left out of v1 on purpose", items: [["Not doing", "Creating servers, multi-server stacks, orchestrating agents at runtime, or a web dashboard. Olympus sets things up, then gets out of the way."]] },
    ],
    outro: {
      title: "What I’d do differently",
      paras: [
        "I assumed every rendered config could be mounted read-only. Then Hermes, Codex and OpenCode all turned out to rewrite their own config while running, and either failed or quietly lost changes. The fix was a one-shot init step that hands each tool a writable copy. Next time I’d check how each tool treats its config before designing the file layout around it.",
        "I’d put the CLI in front of someone else much earlier. The usability pass came right before the release, and it found commands quietly accepting flags they ignored and help that wouldn’t show without a stack file.",
      ],
    },
    prev: ["← All work", "/#work"],
    next: ["Next: QuantLabs →", "/work/quantlabs"],
  },
  {
    slug: "quantlabs",
    kind: "work",
    kicker: "Case study, Raisoni Tech Hackathon 2026",
    title: "QuantLabs",
    lede: "Describe a trading strategy in plain English and get a backtest across 2,300+ NSE/BSE stocks.",
    meta: [
      ["My part", "NLP pipeline and market sentiment"],
      ["Team", "3 people"],
      ["Stack", "Python, FastAPI, React, Gemini"],
      ["Links", <a href="https://quant-ecru-seven.vercel.app/">Live demo</a>],
    ],
    image: { src: "/work/quantlabs.png", alt: "QuantLabs strategy view: a candlestick chart of 20MICRONS with buy and sell signals, a signals table and a market sentiment panel with latest news", w: 2000, h: 1058 },
    summary: [
      ["Problem", "Backtesting, sentiment analysis and portfolio rebalancing are institutional tools. Most retail traders in India don’t have them."],
      ["What we built", "A backtesting engine, a prompt-to-strategy pipeline, a news sentiment pipeline and a portfolio rebalancer, in one platform."],
      ["Result", "Started at Raisoni Tech Hackathon 2026. Now Daemons Build’s own product, and copyrighted."],
    ],
    flow: {
      title: "How it works",
      lanes: [
        [["input", "Plain-English prompt"], ["LLM", "Gemini → strategy spec"], ["core", "Event-driven backtester, 11 strategies", true], ["output", "Backtest report"]],
        [["input", "Live news"], ["NLP", "Sentiment → market regime"], ["core", "10-signal rebalancer", true], ["output", "Portfolio actions"]],
      ],
      note: "Rebalancer signals include HHI concentration, correlation clustering, ATR trailing stops and Kelly sizing.",
    },
    rows: [{
      title: "Decisions",
      items: [
        ["Two model calls, not one", "Gemini first turns the prompt into a fixed JSON spec: 16 indicators, four operators, entry and exit rules. Only then does a second call write the backtest code. A bad prompt fails at the spec, where it’s easy to show the user what was misunderstood."],
        ["Never trust the generated code", "Regex passes fix the deprecated pandas calls the model still writes. The script runs in its own process with a 120-second timeout, so a crash or infinite loop can’t take the API down, and only its last line of output is read as the result. The metrics code is ours, appended after generation, so returns and drawdown are always computed the same way."],
        ["Sentiment as a regime, not a score", "Headlines come from three NewsAPI feeds: global business, Indian business and a keyword search for Nifty, RBI, tariffs and war. Gemini sorts them into bullish, bearish, neutral or high volatility, with a risk score and a view per sector. The rebalancer acts on the regime. If Gemini is down, it reports “unknown” instead of failing the whole pipeline."],
        ["Hybrid backtester", "Signals are computed for the whole series at once, which is fast. Trades are then simulated bar by bar, because position size depends on the capital left after the last trade."],
      ],
    }],
    outro: {
      title: "What I’d do differently",
      paras: [
        "I expected a clear prompt to be enough. Tell Gemini to use modern pandas and it would, on one call, then write deprecated code on the next. I ended up adding a repair pass after generation. Next time I’d treat model output like user input from day one: check it and fix it, never assume.",
        "I made Gemini the only way to get a sentiment reading. When it hit rate limits, the panel just said “unknown”. I’d keep a simple scorer that runs without the model, so the rebalancer always has something to act on.",
      ],
    },
    prev: ["← Olympus", "/work/olympus"],
    next: ["Next: Quill AI →", "/work/quill-ai"],
  },
  {
    slug: "quill-ai",
    kind: "work",
    kicker: "Case study",
    title: "Quill AI",
    lede: "A Firefox extension that fills repetitive forms with AI.",
    meta: [
      ["Built", "Feb 2026"],
      ["Context", "Minor project"],
      ["Stack", "JavaScript, OpenRouter, OCR.Space"],
      ["Links", <><a href="https://addons.mozilla.org/en-US/firefox/addon/quill-ai/">Firefox Add-ons</a>, {gh("https://github.com/Haze-dev1/Automated_autofill_Extension-Minor_project-")}</>],
    ],
    summary: [
      ["Problem", "Job applications and sign-up forms ask for the same name, email, links and “why do you want to join us” on every site. I got tired of typing them."],
      ["What I built", "A Firefox extension. Upload your resume once to build a profile; on any form, one click fills the simple fields from it and has AI write the long answers."],
      ["Status", "Published on Firefox Add-ons. Copyright filing in progress."],
    ],
    flow: {
      title: "How it works",
      lanes: [
        [["once", "Upload resume PDF"], ["OCR", "OCR.Space extracts the text"], ["profile", "Saved in the browser", true]],
        [["any form", "Read name, id, label, placeholder"], ["simple field", "Rules match it to the profile"], ["long answer", "AI writes it from the profile", true], ["fill", "Set value, fire input events"]],
      ],
    },
    rows: [{
      title: "Decisions",
      items: [
        ["AI only where it helps", "Name, email, phone, links and dates are matched with plain rules against each field’s name, id, label and placeholder. That’s instant, free and never wrong in a creative way. The model only writes long answers, like “Why do you want to join us?”, using your profile as context."],
        ["Fill like a person would", "Setting a field’s value isn’t enough on React or Vue forms, so every fill fires input, change and blur events. Dropdowns match by value, then by visible text, with common variants like “M” for male. Password, file and hidden fields are never touched."],
      ],
    }],
    outro: {
      title: "What I’d do differently",
      paras: [
        "The AI and OCR keys ship inside the extension. I’d put the calls behind a small server, or let people bring their own key.",
        "The rules miss fields with odd labels. I’d send the form’s structure to the model once and let it map every field, keeping the rules as a fast first pass.",
      ],
    },
    prev: ["← QuantLabs", "/work/quantlabs"],
    next: ["All work →", "/#work"],
  },
  {
    slug: "devdb",
    kind: "projects",
    kicker: "Technical write-up",
    title: "DevDB",
    lede: "A single-node, in-memory vector search engine in Rust, with its own HNSW index, metadata filtering and memory-mapped snapshots.",
    meta: [["Stack", "Rust, ~2.1k lines"], ["Libraries", "No external ANN libraries"], ["Status", "In progress"]],
    intro: { title: "What it is", text: "RAG-style apps need fast nearest-neighbour search over embeddings, filtered by metadata, without running a distributed vector database. DevDB is an embeddable library for that, with an optional HTTP/JSON server so other languages can use it." },
    flow: {
      title: "How it works",
      lanes: [
        [["insert", "Vector + payload"], ["normalise", "Unit length, so cosine = dot product"], ["store", "Flat Vec<f32> + HNSW graph", true]],
        [["query", "Vector + filters"], ["search", "HNSW, 4 × top_k candidates", true], ["filter", "AND over payload fields"], ["return", "Top k"]],
        [["save", "DVDB v2 binary snapshot"], ["load", "Zero-copy mmap (v1 still readable)"]],
      ],
    },
    rows: [{
      title: "The interesting parts",
      items: [
        ["HNSW from scratch", "Layered proximity graph with the original paper’s defaults: m = 16, m_max0 = 2m, ef_construction = 200. A brute-force O(n) index sits beside it as the ground truth for recall."],
        ["One flat buffer", "Every vector lives in one contiguous Vec<f32>, normalised on insert, so similarity is a dot product the compiler can auto-vectorise."],
        ["Post-filtering", "Filters run after the graph search on 4 × top_k candidates: simple and fast, with a known weakness when a filter matches very few items."],
        ["mmap snapshots", "A custom binary format loads with zero copies through memmap2, and older bincode snapshots still load."],
      ],
    }],
    outro: {
      title: "Status and what’s next",
      paras: ["Working as a library and server. Side-by-side runs against Qdrant are set up but not run yet."],
      todo: ["Heuristic neighbour selection for better recall at low ef_search", "Filter-aware graph traversal (ACORN-style)", "Deletes with tombstones and compaction", "Quantisation and a disk-resident index (DiskANN-style)"],
    },
    prev: ["← All projects", "/#projects"],
    next: ["Next: Zord →", "/projects/zord"],
  },
  {
    slug: "zord",
    kind: "projects",
    kicker: "Technical write-up",
    title: "Zord",
    lede: "KYC on Solana where the app learns one thing, “verified”, and never sees your documents.",
    meta: [["Stack", "Circom, Groth16, Arcium, Anchor"], ["Context", "Turbin3, Formos Studio"], ["Status", "In progress"], ["Links", gh("https://github.com/Haze-dev1/Zord-Turbin3")]],
    intro: { title: "The problem", text: "Every app that needs KYC asks for your passport and your PAN card, and keeps copies. Each copy is one more place your identity can leak from. Zord checks that the two documents belong to the same person, then stores only the answer on chain." },
    flow: {
      title: "How it works",
      lanes: [[["1. user device", "Hash passport and PAN fields with Poseidon"], ["2. zk proof", "Circom circuit proves the hashes match the same name and date of birth"], ["3. arcium", "Compares the two hashes while they stay encrypted"], ["4. solana", "Anchor program writes verified = true to a PDA", true]]],
      note: "Raw fields never leave the device. Only hashes, a proof and a yes or no move forward.",
    },
    rows: [{
      title: "The interesting parts",
      items: [
        ["The circuit", "Three fields from each document go through Poseidon(3). The circuit checks both hashes against the public inputs and adds two constraints: passport name equals PAN name, passport date of birth equals PAN date of birth. If either fails, no proof exists."],
        ["Encrypted matching with Arcium", "The match runs as an Arcium encrypted instruction. It takes both hashes encrypted, compares them inside the MPC network and returns 1 or 0, encrypted to the user. No single node sees the inputs."],
        ["On-chain state", "One PDA per user at seeds [“kyc”, user]. It holds is_verified, a timestamp and the SHA-256 of the attestation, so anyone can check the result later without seeing what produced it."],
      ],
    }],
    outro: {
      title: "Status and what’s next",
      paras: ["The circuit, the Arcium instruction and the Anchor program work separately. What’s left is joining them into one flow."],
      todo: ["Verify the Groth16 proof on chain instead of trusting the attestation", "One client that runs proof, match and submit in order"],
    },
    prev: ["← DevDB", "/projects/devdb"],
    next: ["All projects →", "/#projects"],
  },
];

// ---------- Writing

// A body block: a paragraph, a heading ({ h }), a bullet list ({ list }) or an image ({ img }).
export type Block = string | { h: string } | { list: string[] } | { img: string; width: number; height: number; alt: string; note?: string };
// date is ISO (YYYY-MM-DD): posts sort by it, newest first.
export type Post = { slug: string; date: string; title: string; tag: "deep-dive" | "story" | "take"; from?: string; lesson: string; beats: [string, string][]; body?: Block[] };
export const posts: Post[] = [
  {
    slug: "every-distro",
    date: "2026-12-12",
    title: "Every Linux distro is the same, and that’s fine",
    tag: "take",
    lesson: "I’ve hopped from Ubuntu to NixOS, Arch, Fedora and Omarchy. They all run the same kernel and do the same job. Pick one and start tinkering.",
    beats: [],
    body: [
      "I’ve used all three big operating systems: Windows, macOS and Linux. On Linux alone, I’ve installed more distros than I can count on one hand. After more than three years of hopping, here’s my take: they’re mostly the same, and that’s fine.",
      { h: "Where I started" },
      "I grew up on Windows. My first computer ran Windows XP, and most of my nostalgic computer memories live there. Then came Vista, and then Windows 7, which I used for most of my childhood. It’s still my favourite Windows.",
      "Two things stuck with me from those years: I loved experimenting, and I loved a clean-looking screen. Later I got a gaming laptop with Windows 10, then Windows 11.",
      { h: "Ubuntu, and back again" },
      "My second laptop, the one I still have, is a Lenovo IdeaPad with a Core Ultra 7 and 32 GB of RAM. It was the best machine I could get at that point, and it’s the one I experimented on.",
      "The first Linux I installed was Ubuntu, dual-booted next to Windows 11. I knew almost nothing about how Linux worked. I used it for a few months, then wiped it and went back to Windows: some apps didn’t run, I couldn’t play my games, and dual booting kept breaking something or other.",
      "I came back. Since then, every install has taken the whole disk. I haven’t dual-booted again.",
      { h: "NixOS, Arch and a lot of desktops" },
      "Next I tried NixOS. As a beginner it was hard. I wrote the config files and got a usable setup, but I didn’t even know what Hyprland was yet.",
      "That’s when it clicked that there was much more out there than Windows, or than the desktop I was using. I went back to Ubuntu, the one I knew, and it stayed on my laptop for a long time. On that one install I tried GNOME, i3, XFCE and more.",
      "I also tried Arch. Installing it was not pleasant: I’d never done it before, and the guides I found weren’t great. I got it working and kept it for a few days, but pacman and yay felt unfamiliar, so I moved on.",
      { h: "Fedora: the happiest I’d been" },
      "Fedora had a shine to it. It’s meant to be friendly to developers, and I hadn’t tried it yet. I started on GNOME, got tired of it, and moved to KDE. Then I kept going: Niri, Hyprland, XFCE, i3. At one point I had five or six desktops installed on one Fedora system.",
      "That was the most fun I’d had on Linux. Tiling window managers were the big find. After a while I only worked in them, and I riced a lot of setups along the way. Even filling in a form on the Windows machine at home, I could feel how slow it was next to Hyprland.",
      { h: "Omarchy" },
      "Then Omarchy started going around the tech world. It’s DHH’s distro: built on Arch, opinionated, and already riced. I tried version 3.3 in a virtual machine and liked it. When I heard Omarchy Quattro was close, I installed it on my laptop as soon as it came out.",
      "It was one of the best decisions I’ve made with a computer. It made me think about what a user needs, what I need, and what people actually want from a machine.",
      "A lot of people call it bloated, and most people don’t need everything DHH needs. That’s the point of an opinionated distro: it’s his setup, and you change what you don’t want. I mostly agree with the choices he’s made. I still use Omarchy today.",
      { h: "Why I’m on a Mac now" },
      "The IdeaPad’s specs are great. The problem was the keyboard. A few number keys stopped working, and Hyprland is built around workspaces you switch with number keys. The battery went too. I kept using it like that for a long time, in and out of repair, before I bought a Mac.",
      "The Mac is my main machine now. The IdeaPad still runs Omarchy.",
      { h: "My take" },
      "Linux is one of the best things to happen to computing. Linus Torvalds’ kernel runs a huge share of the devices in our lives. That’s not an opinion, just a fact.",
      "It also gave a lot of people something to argue about. From the outside the open-source world looks ideal. From the inside, it’s the most toxic community I’ve seen, mostly because everyone has a different opinion. Look under the hood, though, and all of those opinions sit on one thing: the same kernel.",
      "People built distros around their ideas, and users sorted themselves into them, picking whatever fit their workflow. The stereotypes write themselves:",
      { list: [
        "Ubuntu: you like to play it safe.",
        "Fedora: you want to be cool.",
        "Kali: you want to brag.",
        "Arch or Omarchy: you want the bleeding edge and new things to try.",
      ] },
      "Once you actually use them, the labels fall away. What really differs is small: the defaults, the package manager you install things with, and the firewall, which most people never touch. None of it matters much. You can install whatever you want on any of them.",
      "So here’s my real take: every distro is basically the same. Most people couldn’t tell them apart, and most don’t need half the things people fight about. Pick one that works for you and get on with your work.",
      { h: "What I took away" },
      "A computer’s job is to do work for us and make life easier. Nearly every distro does that. A few seem built to make you suffer, but they’re the exception.",
      "So the nerd in me will say it: go try Linux. Not for a particular distro, but for the tinkering. Breaking and fixing your own setup teaches you more than consuming another hour of content about it.",
    ],
  },
  {
    slug: "obsidian-vault",
    date: "2026-12-12",
    title: "My Obsidian vault is my agents’ memory",
    tag: "deep-dive",
    lesson: "Context is what makes an agent useful. I keep mine in one Obsidian vault that every agent on every machine reads, synced for free with Syncthing.",
    beats: [],
    body: [
      "Every new agent session starts from zero. Switch the model, the harness or the machine, and whatever the last agent knew is gone.",
      "Since I started using AI seriously, I’ve worked across a lot of models, harnesses, interfaces and machines. Context is what ties them together. It connects what needs doing to what the agent knows, so it does the work properly. Lose it, and the agent guesses.",
      { h: "What I tried" },
      "First, a plain Markdown file. I put everything in it, shared it with whichever agent or machine I was on, and hoped it would pick up where the last one stopped. It was as basic as it sounds.",
      "Then Notion. It’s a great tool, and its sync across devices is the best I’ve used. The problem was tokens. Reading and writing through the Notion MCP and plugins cost so many that saving context ate into the budget for the actual project.",
      "What worked was Obsidian: a vault of plain Markdown files that my agents read and write. Andrej Karpathy helped make this idea popular, and it fits the way I work.",
      { h: "My machines" },
      "I don’t work on one computer, so the vault has to be everywhere I am:",
      { list: [
        "Mac: my main machine. Most of my work happens here, including my internship.",
        "Linux and AI boxes: where agents work on my personal projects and test what I build. The main one is a laptop running Omarchy.",
      ] },
      { h: "How it fits together" },
      { img: "/writing/vault.svg", width: 780, height: 500, alt: "My Mac and my Linux and AI boxes keep one Obsidian vault in sync with Syncthing. Every agent session reads the Dashboard, then the project docs and the last 10 tracker lines, does the task, and writes back with /dump. One RULES.md in the vault, linked as CLAUDE.md, AGENTS.md and GEMINI.md, is what every agent follows." },
      { h: "Keeping it in sync" },
      "I use Syncthing. I first used it years ago to sync Obsidian notes between my phone and my laptop. It’s free, open source, and syncs straight between my machines, with no cloud in between.",
      "When an agent edits a note on one machine, the change reaches the others within a few seconds, and I carry on there. Syncthing watches the folder for changes, and rescans everything every six hours in case it missed one.",
      "It also keeps 30 days of old versions, so a bad edit is never final. If two machines change the same file at once, it keeps both copies instead of picking one.",
      { h: "One rules file for every agent" },
      "The rules live in one file in the vault, RULES.md. Every agent’s global instructions file is a link to it: CLAUDE.md for Claude Code, AGENTS.md for Codex, OpenCode and pi, and GEMINI.md for Gemini.",
      "So I edit the rules once, on any machine. Syncthing carries the change, and every agent on every machine follows the new version from its next session. The rules say:",
      { list: [
        "Start at the Dashboard: one table of every project, with its status, stack and links.",
        "Read the project’s product doc, its tech stack and the last ten lines of its tracker. Open anything else only when it’s needed.",
        "Write only when I ask, with /dump.",
        "Never create a project folder. That’s what /new-project is for.",
        "Never rewrite old tracker lines. Only add new ones.",
        "Never put secrets in the vault.",
      ] },
      "Reading only what the task needs is the point. Notion cost me tokens every time I saved context. Here an agent reads a few short files and gets to work.",
      { h: "What’s in the vault" },
      { list: [
        "Projects: one folder per active project.",
        "Proposed Projects: ideas I haven’t started yet, each with its own research and decisions.",
        "Skills: my own agent skills. The ones every agent uses, like /dump and /new-project, sit next to the rules file.",
        "GitHub Hygiene: my branch and commit conventions, which agents follow whenever they touch git.",
        "Templates: one for every kind of file. Every new file starts from one.",
        "Inbox: notes that don’t belong to a single project.",
        "Resources: books and reference material. Agents only open it when I ask about a topic, and go through an index to find it.",
        "Notes: my personal notes. Agents stay out unless I ask.",
      ] },
      { h: "Inside a project folder" },
      { list: [
        "product: what it is and who it’s for.",
        "tech_stack: what it’s built with, and why.",
        "userflow, customers and references.",
        "adr: one numbered file per decision.",
        "sessions: one note per working session, named by date, machine and topic.",
        "tracker: one line per change, with the date, machine, agent, session and what changed.",
      ] },
      { h: "Writing back" },
      "/dump is how a session ends. The agent writes a session note with what got done, what was decided and what’s next. It adds a line to the tracker and updates the project’s date on the Dashboard. If the product, the stack or a decision changed, it updates that doc too.",
      "Before any of that, it looks for sync conflicts and merges them, so two machines never leave two versions of the truth.",
      { h: "What it looks like in practice" },
      "On one project, agents on my Linux laptop and Claude Code on my Mac worked on the same day. Each session left a line in the same tracker: the date, the machine, the agent and what changed. Whichever agent I opened next, on either machine, could see exactly where things stood.",
      "This website came out of it too. The dates and details in the Olympus case study came straight from the vault’s session notes.",
      { h: "What I took away" },
      "The tool matters less than where the context lives. Keep it in plain files you own, on every machine you use, and any agent can pick up where the last one stopped. Mine costs nothing: Obsidian, Markdown and Syncthing.",
    ],
  },
  {
    slug: "first-internship",
    date: "2026-11-14",
    title: "What my first internship taught me beyond code",
    tag: "story",
    from: "Win Capital Funds",
    lesson: "At Win Capital Funds I built the NLP behind a trading signal product, and learned that shipping it with a team is a skill of its own.",
    beats: [],
    body: [
      "Win Capital Funds was my first job in the industry, and the first internship of my engineering degree. From March to September 2026 I was the NLP Pipeline Lead Intern. The NLP side of their trading signal product was mine: pulling in news and market data, and turning it into a read on the market’s mood that the signals could use.",
      "I went in blank. I didn’t know what an engineering team looked like day to day, what problems I’d run into, or what being a lead would mean for an intern. My plan was the one most freshers have: figure it out as we go.",
      { h: "What I built" },
      "The main project was Signal Intelligence. It generates trading signals for US stocks on NYSE and Nasdaq from market sentiment and backtested data.",
      "NLP sat at the centre of it. I built the system that scores market sentiment and sets the rules the signals are built from. I also built many of the pipelines that fed it, pulling news and market data from more than five sources. A backtesting engine, built alongside, tested how the signals would have done. We took Signal Intelligence from planning all the way to finished.",
      "The second project was looser: a research space for the founder and the team to find out what AI could do in markets. We built a custom backtesting engine for it, then used AI to combine strategies and come up with new ones. We tested them across forex, metals, futures, options and crypto.",
      { h: "The mentor" },
      "The team was small. The founder worked closely with us engineers, and we had a tech lead with years in the industry. He shaped how I work more than anyone has.",
      "I could already write code. What he showed me was everything professional engineering needs around it:",
      { list: [
        "Using Git the way a team does, including resolving merge conflicts by hand.",
        "Fixing lint errors before code reaches review.",
        "Letting CI/CD check every change before it ships.",
        "Packaging services in Docker, so “works on my machine” stops being an excuse.",
      ] },
      "He also ran us on a real process. Every feature took the same path: plan it, write our own tickets, build it in phases, merge to develop, test in QA, then deploy.",
      "None of this is hard. College just doesn’t teach it. You learn it by working next to someone who does it every day.",
      { h: "What I took away" },
      "I went in thinking engineering meant writing code. I came out knowing it also means everything around the code: branches, reviews, tickets, tests and deploys. That’s what makes code safe to ship with other people.",
      "It was my first step into the industry, and I still build the way he showed me.",
    ],
  },
  {
    slug: "liking-ai-again",
    date: "2026-12-05",
    title: "I used to hate AI",
    tag: "story",
    from: "eigi.ai",
    lesson: "I judged AI from the outside, by what people bragged about. Using it on a real client project changed my mind.",
    beats: [],
    body: [
      { h: "Where I was" },
      "I used to hate AI. People were racing to write code with it, and to me it looked like an easy way out.",
      "At my first internship, AI wasn’t part of how we worked. I read about new tools all the time but never got to try them. I had Claude Code installed, and I didn’t really know how to use it.",
      "Meanwhile everyone online was showing off their AI setups. I couldn’t tell what was real and what was bragging.",
      { h: "What I was hoping for" },
      "When I joined eigi.ai as a Forward Deployed Engineer Intern, I wanted to find out for myself. Not from posts, but by using these tools on real work.",
      "Real work came fast. Right after I joined, I was handed a new client project to lead. I wasn’t doing it alone: a few teammates built other features, and a senior mentored all of us.",
      { h: "What happened" },
      "First, I was slow. I’d brought a strict way of structuring code and running projects from my last internship. It was built for older systems, and the apps I was building now didn’t work that way. For the first few weeks I kept forcing it. Once I let it go and built the way the work needed, I picked up pace.",
      "The project became LRN, interview prep for students recruiting into investment banking. I built phase one end to end, on Next.js and FastAPI. After the first version shipped, we aimed for a major version every two weeks, sometimes sooner.",
      "Once it was stable, I got to build the AI parts. First voice mock interviews, where an AI interviewer asks technical questions out loud and tells you what you covered and what you missed. Then consulting case interviews with a whiteboard. I wanted something a general agent like Claude or Codex couldn’t easily copy.",
      "The client loved it. It was my first client project, and that meant a lot.",
      "Later my work grew past LRN, into Eigi Desktop, the agent harness the company is building. I’d watched it from its first versions. Now I contribute to it.",
      { h: "Living on the bleeding edge" },
      "Somewhere along the way, I fell back in love with AI.",
      "I live on the bleeding edge now. I test a lot of new tools, most of them still in beta, and that’s how I’ve come to love the new things people are building.",
      "The cost is that things break. Anything can break at any moment, and sometimes I can’t even tell why.",
      { h: "What I took away" },
      "I judged AI from the outside, by what other people said about it. The only way to know what a tool is worth is to use it on real work, even when it breaks.",
      "I’m still at eigi.ai, and I’m curious what I’ll get to try next.",
    ],
  },
];

// Newest first. The home page shows the first five; /writing shows them all.
export const postsByDate = [...posts].sort((a, b) => b.date.localeCompare(a.date));
export const fmtDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export const bio = [
  "I’ve always taken things apart to see how they work. It started with hardware, then moved to software and late-night debugging. Now it’s systems people depend on: an agent harness at eigi.ai, a trading research stack at Win Capital Funds, and tools like Olympus that I build for myself first.",
  "Most projects start with a small “what if” and grow from there. Outside work I mentor and judge at hackathons, speak about Solana, and send fixes to open source.",
];
