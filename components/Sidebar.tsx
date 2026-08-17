import Image from "next/image";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiSupabase,
  SiWordpress,
  SiShopify,
} from "react-icons/si";

export default function Sidebar() {
  return (
    <aside className="w-80 p-6">
 <Image
  src="/profile.png"
  alt="Profile"
  width={90}
  height={90}
  className="rounded-full border border-zinc-800 object-cover"
/>
      {/* Name */}
      <h1 className="text-2xl font-bold mt-5 tracking-tight text-white">
        Rohan Christopher Calape
      </h1>

      {/* Title */}
      <p className="text-zinc-500 text-xm font-medium mt-1">
        Full Stack Developer
      </p>

      {/* About */}
      <p className="text-zinc-400 text-xs leading-6 mt-5">
        I develop websites and web applications using{" "}
        
        <a
          href="https://react.dev"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 hover:bg-cyan-500/20 transition"
        >
          <SiReact size={10} />
          React
        </a>{" "}
        
        <a
          href="https://nextjs.org"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-medium bg-white/10 text-white border border-white/20 hover:bg-white/20 transition"
        >
          <SiNextdotjs size={10} />
          Next.js
        </a>{" "}
        
        <a
          href="https://www.typescriptlang.org"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20 hover:bg-blue-500/20 transition"
        >
          <SiTypescript size={10} />
          TypeScript
        </a>{" "}
        
        <a
          href="https://nodejs.org"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-medium bg-green-500/10 text-green-400 border border-green-500/20 hover:bg-green-500/20 transition"
        >
          <SiNodedotjs size={10} />
          Node.js
        </a>{" "}
        
        and{" "}
        
        <a
          href="https://supabase.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 transition"
        >
          <SiSupabase size={10} />
          Supabase
        </a>
        . I build responsive user interfaces, authentication systems,
        REST APIs, database-driven applications, and full-stack solutions.
        
        <br />
        <br />

        I also have experience with{" "}
        
        <a
          href="https://wordpress.org"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-medium bg-sky-500/10 text-sky-400 border border-sky-500/20 hover:bg-sky-500/20 transition"
        >
          <SiWordpress size={10} />
          WordPress
        </a>{" "}
        
        and{" "}
        
        <a
          href="https://shopify.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-medium bg-lime-500/10 text-lime-400 border border-lime-500/20 hover:bg-lime-500/20 transition"
        >
          <SiShopify size={10} />
          Shopify
        </a>
        , including website customization, content management,
        e-commerce store setup, and maintenance.
      </p>
    </aside>
  );
}