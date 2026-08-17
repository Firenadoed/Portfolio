export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export interface Project {
  slug: string;
  title: string;
  image: string;
  shortDescription: string;
  status: string;
  techStack: { name: string; icon: string }[];
  liveUrl: string;
  gallery: string[];
  features: ProjectFeature[];
  challenges: ProjectChallenge[];
  sections: {
    architecture: string;
  };
}

export const projects: Project[] = [
  {
    slug: "laundrygo",
    title: "Laundry Shop Booking and Management System",
    image: "/LaundryGo/LaundryGo_main.jpeg",
    shortDescription:
      "LaundryGo is a complete laundry management ecosystem consisting of three interconnected platforms: a customer booking mobile app, a delivery management app, and a web-based administration system for shop owners and employees.",
    status: "Completed",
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
      "/LaundryGo/app4.jpg",
      "/LaundryGo/app1.jpg",
      "/LaundryGo/app2.jpg",
      "/LaundryGo/app3.jpg",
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
    image: "/Figgerits/main.jpg",
    shortDescription:
      "A programming-themed puzzle game where players decode clues and discover hidden words related to software engineering concepts.",
    status: "Completed",
    techStack: [
      { name: "Node.js", icon: "node" },
      { name: "Express.js", icon: "express" },
    ],
    liveUrl: "https://game-wsn3.onrender.com",
    gallery: [
      "/Figgerits/game1.png",
      "/Figgerits/game2.png",
      "/Figgerits/game3.png",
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