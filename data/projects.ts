export const projects = [
  {
    slug: "laundrygo",

    title: "Laundry Shop Booking and Management System",

    image: "/LaundryGo/LaundryGo_main.jpeg",

    shortDescription:
      "LaundryGo is a complete laundry management ecosystem consisting of three interconnected platforms: a customer booking app, a delivery management app, and a web-based administration system for shop owners and employees. The platform streamlines booking, order processing, delivery coordination, customer communication, and business operations, helping local laundry shops digitize and automate their services.",

    status: "Completed",

    techStack: [
      { name: "React Native", icon: "react" },
      { name: "Expo", icon: "expo" },
      { name: "Node.js", icon: "node" },
      { name: "Supabase", icon: "supabase" },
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

    sections: {
      overview: `
LaundryGo is a production-grade laundry booking platform designed to connect customers and laundry businesses through a single digital ecosystem.
      `,
    },
  },

  {
    slug: "figgerits-word-game",

    title: "Figgerits Word Game",

    image: "/Figgerits/main.jpg",

    shortDescription:
      "Figgerits Word Game is a programming-themed puzzle game that challenges players to solve word clues using common programming terms. The game helps players improve logical thinking and familiarize themselves with software development concepts through an interactive word-solving experience.",

    status: "Completed",

    techStack: [
      { name: "Node.js", icon: "node" },
      { name: "Express.js", icon: "express" },
    ],

    liveUrl: "https://game-wsn3.onrender.com",

    gallery: [
      "/Figgerits/game1.jpg",
      "/Figgerits/game2.jpg",
      "/Figgerits/game3.jpg",
    ],

    sections: {
      overview: `
Figgerits Word Game is a programming-inspired puzzle game where players decode clues and discover hidden words related to programming concepts. It combines vocabulary, problem-solving, and technical knowledge to create an engaging learning experience for programmers and beginners.
      `,
    },
  },
];