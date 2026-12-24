import Link from "next/link";
import { iconMap } from "@/types/project";
import type { TechIcon } from "@/types/project";

interface TechStackIconsProps {
  items: TechIcon[];
  size?: "sm" | "md";
  selectedTech?: string;
  onSelectTech?: (name: string) => void;
}

export default function TechStackIcons({
  items,
  size = "md",
  selectedTech,
  onSelectTech,
}: TechStackIconsProps) {
  const isSmall = size === "sm";

  return (
    <div className={`flex flex-wrap ${isSmall ? "gap-3" : "gap-4"}`}>
      {items.map((tech) => {
        const Icon = iconMap[tech.icon];
        const isSelected =
          selectedTech && selectedTech.toLowerCase() === tech.name.toLowerCase();

        const inner = (
          <div className="group/tech relative flex flex-col items-center gap-1.5">
            {/* Hover Tooltip */}
            <span
              role="tooltip"
              className="pointer-events-none absolute -top-8 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/15 bg-[#171717] px-2 py-0.5 font-mono text-[10px] font-medium text-neutral-100 opacity-0 shadow-lg transition-all duration-150 group-hover/tech:-translate-y-0.5 group-hover/tech:opacity-100"
            >
              {tech.name}
            </span>

            {/* Icon Tile */}
            <div
              className={`flex items-center justify-center rounded-lg border transition-all duration-150 pill-inset ${
                isSmall ? "h-8 w-8" : "h-10 w-10"
              } ${
                isSelected
                  ? "border-neutral-200 bg-neutral-100 text-neutral-950"
                  : "border-white/[0.1] bg-white/[0.03] text-neutral-300 group-hover/tech:-translate-y-0.5 group-hover/tech:border-white/25 group-hover/tech:bg-white/[0.08] group-hover/tech:text-white"
              }`}
            >
              {Icon ? (
                <Icon className={isSmall ? "h-4 w-4" : "h-[18px] w-[18px]"} />
              ) : (
                <span className="font-mono text-[10px] font-semibold">
                  {tech.name.slice(0, 2).toUpperCase()}
                </span>
              )}
            </div>

            {/* Label Below */}
            <span
              className={`max-w-[72px] truncate text-center font-medium transition-colors ${
                isSmall ? "text-[10px]" : "text-[11px]"
              } ${
                isSelected
                  ? "text-neutral-100"
                  : "text-neutral-500 group-hover/tech:text-neutral-200"
              }`}
            >
              {tech.name}
            </span>
          </div>
        );

        if (onSelectTech) {
          return (
            <button
              key={tech.name}
              type="button"
              onClick={() => onSelectTech(tech.name)}
              aria-label={`Filter by ${tech.name}`}
              className="cursor-pointer focus:outline-none"
            >
              {inner}
            </button>
          );
        }

        return (
          <Link
            key={tech.name}
            href={`/projects?tech=${encodeURIComponent(tech.name)}`}
            aria-label={`Filter projects by ${tech.name}`}
            className="focus:outline-none"
          >
            {inner}
          </Link>
        );
      })}
    </div>
  );
}
