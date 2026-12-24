"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  User,
  Briefcase,
  FolderGit2,
  Award,
  Activity,
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  X,
} from "lucide-react";
import { projects } from "@/data/projects";

interface CommandItem {
  id: string;
  label: string;
  sublabel?: string;
  group: "Navigation" | "Projects" | "Actions";
  icon: React.ReactNode;
  action: () => void;
}

export default function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === "Escape" && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (open) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 10);
      return () => window.clearTimeout(id);
    }
  }, [open]);

  const closePalette = () => {
    setQuery("");
    setActiveIndex(0);
    onOpenChange(false);
  };

  const items: CommandItem[] = useMemo(() => {
    const jumpTo = (hash: string) => {
      onOpenChange(false);
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      } else {
        router.push(`/${hash}`);
      }
    };

    return [
      {
        id: "nav-about",
        label: "About",
        sublabel: "Background & core stack",
        group: "Navigation",
        icon: <User className="h-4 w-4" />,
        action: () => jumpTo("#about"),
      },
      {
        id: "nav-experience",
        label: "Experience",
        sublabel: "NORSU Accounting Office, PhilX Condev",
        group: "Navigation",
        icon: <Briefcase className="h-4 w-4" />,
        action: () => jumpTo("#experience"),
      },
      {
        id: "nav-projects",
        label: "Projects",
        sublabel: "Selected engineering case studies",
        group: "Navigation",
        icon: <FolderGit2 className="h-4 w-4" />,
        action: () => jumpTo("#projects"),
      },
      {
        id: "nav-credentials",
        label: "Credentials",
        sublabel: "KOICA DX Center AI & Big Data",
        group: "Navigation",
        icon: <Award className="h-4 w-4" />,
        action: () => jumpTo("#credentials"),
      },
      {
        id: "nav-activity",
        label: "GitHub Activity",
        sublabel: "Live contribution graph",
        group: "Navigation",
        icon: <Activity className="h-4 w-4" />,
        action: () => jumpTo("#activity"),
      },
      {
        id: "nav-contact",
        label: "Contact",
        sublabel: "Send a message directly",
        group: "Navigation",
        icon: <Mail className="h-4 w-4" />,
        action: () => jumpTo("#contact"),
      },
      ...projects.map((p) => ({
        id: `proj-${p.slug}`,
        label: p.title,
        sublabel: p.techStack.slice(0, 3).map((t) => t.name).join(" · "),
        group: "Projects" as const,
        icon: <FolderGit2 className="h-4 w-4" />,
        action: () => {
          onOpenChange(false);
          router.push(`/projects/${p.slug}`);
        },
      })),
      {
        id: "act-all-projects",
        label: "View Full Project Archive",
        sublabel: "/projects",
        group: "Actions",
        icon: <ArrowUpRight className="h-4 w-4" />,
        action: () => {
          onOpenChange(false);
          router.push("/projects");
        },
      },
      {
        id: "act-copy-email",
        label: copied ? "Copied rohancalape@gmail.com" : "Copy Email Address",
        sublabel: "rohancalape@gmail.com",
        group: "Actions",
        icon: copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />,
        action: () => {
          navigator.clipboard?.writeText("rohancalape@gmail.com");
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        },
      },
      {
        id: "act-github",
        label: "Open GitHub",
        sublabel: "github.com/Firenadoed",
        group: "Actions",
        icon: <ArrowUpRight className="h-4 w-4" />,
        action: () => {
          onOpenChange(false);
          window.open("https://github.com/Firenadoed", "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-linkedin",
        label: "Open LinkedIn",
        sublabel: "Rohan Christopher Calape",
        group: "Actions",
        icon: <ArrowUpRight className="h-4 w-4" />,
        action: () => {
          onOpenChange(false);
          window.open(
            "https://www.linkedin.com/in/rohan-christopher-calape-4008ab180/",
            "_blank",
            "noopener,noreferrer"
          );
        },
      },
    ];
  }, [copied, onOpenChange, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.sublabel?.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  if (!open) return null;

  const safeActiveIndex = filtered.length ? Math.min(activeIndex, filtered.length - 1) : 0;

  const groups = Array.from(new Set(filtered.map((item) => item.group)));

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[safeActiveIndex]) {
      e.preventDefault();
      filtered[safeActiveIndex].action();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[15vh] backdrop-blur-sm"
      onClick={closePalette}
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-xl border border-white/10 bg-[#121212] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <Search className="h-4 w-4 text-neutral-500" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to section, project, or action..."
            className="w-full bg-transparent text-sm text-neutral-100 placeholder-neutral-500 outline-none"
          />
          <button
            type="button"
            onClick={closePalette}
            className="rounded p-1 text-neutral-500 transition hover:bg-white/5 hover:text-neutral-200"
            aria-label="Close command palette"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-xs text-neutral-500">
              No matching commands for &ldquo;{query}&rdquo;
            </p>
          ) : (
            groups.map((group) => (
              <div key={group} className="mb-2 last:mb-0">
                <div className="px-2.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-widest text-neutral-500">
                  {group}
                </div>
                {filtered
                  .filter((item) => item.group === group)
                  .map((item) => {
                    const globalIdx = filtered.findIndex((f) => f.id === item.id);
                    const isActive = globalIdx === safeActiveIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setActiveIndex(globalIdx)}
                        onClick={item.action}
                        className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-sm transition ${
                          isActive
                            ? "bg-white/10 text-neutral-100"
                            : "text-neutral-400 hover:bg-white/5 hover:text-neutral-200"
                        }`}
                      >
                        <span className="flex items-center gap-2.5 truncate">
                          <span className={isActive ? "text-neutral-100" : "text-neutral-500"}>
                            {item.icon}
                          </span>
                          <span className="truncate font-medium">{item.label}</span>
                        </span>
                        {item.sublabel && (
                          <span className="ml-4 shrink-0 truncate font-mono text-[11px] text-neutral-500">
                            {item.sublabel}
                          </span>
                        )}
                      </button>
                    );
                  })}
              </div>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 px-4 py-2 font-mono text-[10px] text-neutral-500">
          <span>↑↓ navigate · ↵ select</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
