export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export interface ProjectBenchmarkMetric {
  value: string;
  label: string;
  detail?: string;
}

export interface ProjectBenchmarks {
  summary: string;
  metrics: ProjectBenchmarkMetric[];
  chartImage?: string;
  chartCaption?: string;
}

export interface Project {
  slug: string;
  title: string;
  image: string;
  video?: string;
  shortDescription: string;
  status: string;
  techStack: { name: string; icon: string }[];
  liveUrl: string;
  gallery: string[];
  galleryCaptions?: string[];
  benchmarks?: ProjectBenchmarks;
  features: ProjectFeature[];
  challenges: ProjectChallenge[];
  sections: {
    architecture: string;
  };
}

export const projects: Project[] = [
  {
    slug: "babaylan",
    title: "Babaylan",
    image: "/babaylan/poster.jpg",
    video: "/babaylan/babaylan-intro.mp4",
    shortDescription:
      "A manuscript-first research workspace for literature discovery, claim-to-passage citation verification, experiment supersession tracking, and research decision memory—paired with an MCP server so AI assistants audit only verified scope.",
    status: "Live",
    techStack: [
      { name: "React", icon: "react" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Vite", icon: "vite" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "Python", icon: "python" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Cloudflare R2", icon: "cloudflare" },
    ],
    liveUrl: "https://babaylan.vercel.app",
    gallery: [
      "/babaylan/ui-workspace.jpg",
      "/babaylan/ui-review.jpg",
      "/babaylan/ui-library.jpg",
      "/babaylan/ui-experiments.jpg",
    ],
    galleryCaptions: [
      "Overview — Draft version tracking, review progress, and items needing attention",
      "Review claims — Cited claim paired with its highlighted PDF passage on page 12",
      "My library — Indexed research PDFs, page counts, and peer-review metadata",
      "Experiments — Logged runs, status badges, and reported metric provenance",
    ],
    benchmarks: {
      summary:
        "Paired AI workflow evaluation (Babaylan MCP vs. raw manuscript & PDF files across 10 audit propositions, commit d62350c) supporting the scoped retrieval architecture.",
      metrics: [
        { value: "-40.5%", label: "Total input tokens", detail: "71,152 vs. 119,606 baseline" },
        { value: "-21.0%", label: "Faster run time", detail: "55.2s vs. 69.8s" },
        { value: "10/10", label: "Verified quotes", detail: "0 missed problems" },
        { value: "0", label: "False alarms", detail: "25% fewer host tool calls" },
      ],
      chartImage: "/babaylan/benchmark.jpg",
      chartCaption:
        "Paired MCP workflow benchmark comparing Babaylan scoped retrieval against raw files across the same manuscript, 5 PDFs, and research logs.",
    },
    features: [
      {
        title: "Claim-to-Passage Citation Verification",
        description:
          "Links manuscript sentences directly to exact source PDF pages and verbatim passages; renumbering citations preserves verified threads while rewriting a claim automatically reopens only the affected check.",
      },
      {
        title: "Experiment Provenance & Supersession",
        description:
          "Connects reported manuscript numbers to fingerprinted experiment runs and notebooks, flagging superseded metrics and requiring explicit signed-in researcher decisions before replacing linked values.",
      },
      {
        title: "Scoped MCP Server for AI Assistants",
        description:
          "Exposes cloud and local research tools over Model Context Protocol so AI assistants read only verified manuscript scope—cutting input tokens by ~40% while eliminating false alarms in paired benchmarks.",
      },
      {
        title: "Sandboxed PDF Security & Decision Memory",
        description:
          "Processes source PDFs in isolated, network-denied runtimes without mutating original SHA-256 hashes, while recording append-only review provenance, contradiction candidates, equation checks, and research decisions.",
      },
    ],
    challenges: [
      {
        challenge:
          "Keeping citation checks and reported metrics accurate across repeated DOCX revisions without losing prior verification work.",
        solution:
          "Built a revision-aware DOCX parser and fingerprinted claim-to-passage graph that carries verified citations across renumbering and isolates rechecks strictly to modified claims or superseded runs.",
      },
      {
        challenge:
          "Giving AI assistants deep context over multi-paper theses without flooding context windows or letting agents silently approve claims.",
        solution:
          "Designed a scoped MCP server with snapshot-bound retrieval, enforced PostgreSQL Row Level Security, and non-authoritative proposals so assistants surface structured evidence while researchers retain final sign-off.",
      },
    ],
    sections: {
      architecture:
        "Babaylan pairs a React 18, TypeScript, Vite, and Tailwind CSS workspace with a FastAPI (Python 3.12) API and Better Auth Node.js service deployed on Vercel, backed by Neon PostgreSQL with enforced Row Level Security and Cloudflare R2 for private source PDFs. A companion Python MCP server and CLI provide local indexing, sandboxed PDF auditing, and scoped context retrieval for AI assistants.",
    },
  },

  {
    slug: "nightshift",
    title: "Nightshift",
    image: "/nightshift/preview.png",
    shortDescription:
      "A local pixel-art clubroom dashboard for AI coding and research agents. Visualizes live subagent work at interactive desks, organizes project updates in a threaded Club Message Board, and ships as a sub-1 MB Rust binary with zero runtime dependencies.",
    status: "Active",
    techStack: [
      { name: "Rust", icon: "rust" },
      { name: "HTML5", icon: "html5" },
      { name: "JavaScript", icon: "javascript" },
    ],
    liveUrl: "https://github.com/Firenadoed/Nightshift",
    gallery: [
      "/nightshift/preview.png",
      "/nightshift/hotspots.png",
      "/nightshift/roster.png",
      "/nightshift/board.png",
    ],
    features: [
      {
        title: "Interactive Pixel-Art Clubroom",
        description:
          "12-desk two-floor pixel-art workspace (daylight Floor 1 and evening Floor 2) where AI agents appear at their desks, wander during Recess, and react to live task status updates.",
      },
      {
        title: "Dual Built-In Modes (Research & Coding)",
        description:
          "Switch seamlessly between Research Mode (Club Lead, RRL Searcher, Experimenter, Verifier, Peer Reviewer, Visuals) and Coding Mode (Tech Lead, Developer, QA Tester, Codebase Scout, UI Designer, Code Reviewer).",
      },
      {
        title: "Threaded Club Message Board",
        description:
          "Collects status updates and findings across chats and club members into per-project threads with agent avatars, roles, statuses, and timestamps.",
      },
      {
        title: "Zero-Dependency Rust Binary & Offline Voices",
        description:
          "Compiles into a tiny standalone Windows executable embedding all frontend assets via build-time bundling, with optional offline character voices and no Python or Node runtime required.",
      },
    ],
    challenges: [
      {
        challenge: "Packaging a rich pixel-art web dashboard, sprites, and local HTTP API into a lightweight zero-setup desktop app.",
        solution:
          "Built a minimal Rust server using tiny_http and embedinator to embed all static assets directly inside a single sub-1 MB portable binary.",
      },
      {
        challenge: "Keeping multiple AI coding harnesses and subagents synchronized cleanly without cluttering the UI.",
        solution:
          "Designed a simple local REST contract (/api/status, /api/board, /api/session/connect) paired with visual roster syncing and per-project threads.",
      },
    ],
    sections: {
      architecture:
        "Nightshift runs a lightweight embedded Rust HTTP server (tiny_http + serde_json) that serves a custom HTML5 Canvas pixel-art clubroom and exposes local JSON endpoints for AI coding agents. Build-time asset embedding via embedinator produces a single portable binary with optional Windows installer packaging.",
    },
  },

  {
    slug: "isekai-inventory",
    title: "Isekai Inventory",
    image: "/isekai-inventory/menu.png",
    shortDescription:
      "A browser-based spatial inventory auto-battler inspired by Backpack Battles. Draft from 430+ items and 125+ weapons in Truck-kun's Shop, arrange polyomino gear on an expandable backpack grid for adjacency synergies, and battle across solo runs, Ghost Arena async PvP, Arena Brawl, and live 1v1 duels.",
    status: "Live",
    techStack: [
      { name: "React", icon: "react" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Vite", icon: "vite" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "Three.js", icon: "threejs" },
      { name: "Supabase", icon: "supabase" },
    ],
    liveUrl: "https://isekai-inventory-beta.vercel.app",
    gallery: [
      "/isekai-inventory/menu.png",
      "/isekai-inventory/prep.png",
      "/isekai-inventory/battle.png",
    ],
    features: [
      {
        title: "Spatial Polyomino Grid & Adjacency Synergies",
        description:
          "Rotate and pack polyomino items (1×1, 1×3, 2×2, L-shapes) across expandable bags, aligning star patterns to trigger damage, crit, poison, mana, block, and haste synergies.",
      },
      {
        title: "430+ Items, Crafting & Gem Socketing",
        description:
          "Five rarity tiers (Common to Godly) with recipe crafting, 2× identical twin merges, and a 5-tier gemstone fusion chain socketable directly into weapons and armor.",
      },
      {
        title: "Deterministic Real-Time Auto-Battle Engine",
        description:
          "Seeded RNG combat pipeline simulating weapon cooldowns, stamina, accuracy, crit, thorns, poison, mana, and Nightfall Fatigue with Three.js projectile trails and x1/x2/x4 speed controls.",
      },
      {
        title: "Async Ghost Arena & Live Multiplayer",
        description:
          "Supports solo roguelike runs through 85+ monsters, asynchronous Ghost Arena PvP against saved player backpacks, 2–4 player Arena Brawl lobbies, and real-time 1v1 duels powered by Supabase.",
      },
    ],
    challenges: [
      {
        challenge: "Ensuring identical combat outcomes across clients in real-time 1v1 duels and asynchronous Ghost Arena replays.",
        solution:
          "Engineered a pure, deterministic TypeScript combat engine driven by seeded RNG so every match resolves identically from the same loadout and seed.",
      },
      {
        challenge: "Making drag-and-drop polyomino packing feel fluid with hundreds of items, recipes, and star-pattern buffs.",
        solution:
          "Implemented auto-swap on single-item overlap, Shift+Click quick-stashing, live recipe progress indicators, and one-click Unpack All reorganization.",
      },
    ],
    sections: {
      architecture:
        "Isekai Inventory is built with React 19, TypeScript, Vite, and Tailwind CSS v4, pairing a deterministic client-side battle simulator and Three.js particle effects layer with Supabase for Ghost Arena loadout snapshots, Arena Brawl lobbies, Elo standings, and real-time 1v1 room synchronization.",
    },
  },

  {
    slug: "laundrygo",
    title: "Laundry Shop Booking and Management System",
    image: "/laundrygo/laundrygo_main.jpeg",
    shortDescription:
      "LaundryGo is a complete laundry management ecosystem consisting of three interconnected platforms: a customer booking mobile app, a delivery management app, and a web-based administration system for shop owners and employees.",
    status: "Live",
    techStack: [
      { name: "React Native", icon: "react" },
      { name: "Expo", icon: "expo" },
      { name: "Node.js", icon: "node" },
      { name: "Supabase", icon: "supabase" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Next.js", icon: "nextjs" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "Leaflet", icon: "leaflet" },
    ],
    liveUrl: "https://laundryadmin-rust.vercel.app/",
    gallery: [
      "/laundrygo/app4.jpg",
      "/laundrygo/app1.jpg",
      "/laundrygo/app2.jpg",
      "/laundrygo/app3.jpg",
    ],
    features: [
      {
        title: "Interconnected 3-App System",
        description:
          "Seamlessly coordinates workflows across a customer mobile app, delivery driver app, and central shop owner web dashboard.",
      },
      {
        title: "Real-Time Order Tracking",
        description:
          "Sub-second order status updates and driver dispatch coordination built with Supabase Realtime subscriptions.",
      },
      {
        title: "Interactive Geolocation & Maps",
        description:
          "Integrated Leaflet maps for route visualization, pickup location pin dropping, and distance estimations.",
      },
      {
        title: "Automated Shop Analytics",
        description:
          "Web admin panel equipped with revenue reports, active order status tables, and customer management.",
      },
    ],
    challenges: [
      {
        challenge: "Synchronizing order state instantly across 3 separate client applications.",
        solution: "Implemented Supabase Realtime webhooks and optimistic UI updates to eliminate manual refresh polling.",
      },
      {
        challenge: "Managing complex multi-role access controls (Customer, Driver, Admin, Staff).",
        solution: "Designed a centralized Row Level Security (RLS) system in PostgreSQL coupled with JWT authentication.",
      },
    ],
    sections: {
      architecture:
        "The LaundryGo architecture leverages Next.js and React Native for modern cross-platform clients, communicating with a Node.js REST API layer and Supabase PostgreSQL database. Realtime websockets drive live order dispatches while Leaflet handles map rendering and geolocation calculations.",
    },
  },

  {
    slug: "figgerits-word-game",
    title: "Figgerits Word Game",
    image: "/figgerits/menu.png",
    shortDescription:
      "A programming-themed puzzle game where players decode clues and discover hidden words related to software engineering concepts.",
    status: "Live",
    techStack: [
      { name: "Node.js", icon: "node" },
      { name: "Express.js", icon: "express" },
    ],
    liveUrl: "https://game-wsn3.onrender.com",
    gallery: [
      "/figgerits/menu.png",
      "/figgerits/game.png",
      "/figgerits/leaderboard.png",
    ],
    features: [
      {
        title: "Interactive Cryptic Word Solver",
        description:
          "Dynamic letter key matching system that updates level puzzles in real time as players solve programming hints.",
      },
      {
        title: "User Authentication & Profiles",
        description:
          "Secure user login and registration system for tracking player progression and level high scores.",
      },
      {
        title: "Matchmaking & Lobby System",
        description:
          "Built-in matchmaking room queue allowing players to search for matches and compare puzzle speeds.",
      },
      {
        title: "Programming Vocabulary Bank",
        description:
          "Extensive dictionary of computer science terminology, data structures, and syntax clues.",
      },
    ],
    challenges: [
      {
        challenge: "Managing dynamic puzzle letter indexing and cross-word letter sync in real time.",
        solution: "Created custom JavaScript dictionary lookup algorithms mapping character position keys directly to puzzle input states.",
      },
      {
        challenge: "Lightweight cloud deployment for low-latency web game sessions.",
        solution: "Optimized Express server routing and static asset rendering deployed on Render cloud platform.",
      },
    ],
    sections: {
      architecture:
        "Figgerits Word Game is powered by a Node.js and Express.js backend architecture. The application handles user sessions, dictionary clue generation, and matchmaking queue states while delivering responsive client-side puzzle rendering.",
    },
  },
];
