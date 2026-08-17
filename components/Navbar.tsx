"use client";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-1 rounded-2xl border border-zinc-800/50 bg-zinc-900/70 backdrop-blur-xl px-2 py-2 shadow-lg">
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.href}
            className="px-4 py-2 rounded-xl text-sm text-zinc-400 hover:text-white hover:bg-zinc-800/60 transition-all duration-300"
          >
            {item.name}
          </a>
        ))}
      </div>
    </nav>
  );
}