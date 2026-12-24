"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface GithubResponse {
  username: string;
  total: number;
  contributions: ContributionDay[];
  error?: string;
}

const LEVEL_CLASSES: Record<number, string> = {
  0: "bg-white/[0.04] border-white/[0.04]",
  1: "bg-emerald-950/90 border-emerald-900/50",
  2: "bg-emerald-800/85 border-emerald-700/40",
  3: "bg-emerald-500/85 border-emerald-400/30",
  4: "bg-emerald-400 border-emerald-300/40",
};

export default function GithubActivity() {
  const [data, setData] = useState<GithubResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [hovered, setHovered] = useState<ContributionDay | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/github")
      .then((res) => res.json())
      .then((json: GithubResponse) => {
        if (active) {
          setData(json);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const weeks = useMemo(() => {
    if (!data?.contributions?.length) return [];
    const cols: ContributionDay[][] = [];
    let currentWeek: ContributionDay[] = [];

    // Align first day to its weekday column (0 = Sun .. 6 = Sat)
    const firstDate = new Date(data.contributions[0].date + "T00:00:00");
    const startPad = firstDate.getDay();
    for (let i = 0; i < startPad; i++) {
      currentWeek.push({ date: "", count: 0, level: 0 });
    }

    for (const day of data.contributions) {
      currentWeek.push(day);
      if (currentWeek.length === 7) {
        cols.push(currentWeek);
        currentWeek = [];
      }
    }
    if (currentWeek.length > 0) {
      cols.push(currentWeek);
    }
    return cols;
  }, [data]);

  return (
    <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-5 pill-inset">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <a
            href="https://github.com/Firenadoed"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 text-sm font-medium text-neutral-200 transition hover:text-white"
          >
            <span>@Firenadoed</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-neutral-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-neutral-200" />
          </a>
        </div>
        <span className="font-mono text-xs tabular-nums text-neutral-400">
          {loading
            ? "Loading activity..."
            : data?.total
              ? `${data.total.toLocaleString()} contributions in the last year`
              : "GitHub contributions"}
        </span>
      </div>

      {loading ? (
        <div className="h-[108px] w-full animate-pulse rounded-lg bg-white/[0.03]" />
      ) : weeks.length > 0 ? (
        <div className="overflow-x-auto pb-1">
          <div className="inline-flex gap-[2px]">
            {weeks.map((week, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-[2px]">
                {week.map((day, dIdx) =>
                  day.date ? (
                    <div
                      key={day.date}
                      onMouseEnter={() => setHovered(day)}
                      onMouseLeave={() => setHovered(null)}
                      title={`${day.count} contributions on ${day.date}`}
                      className={`h-[9px] w-[9px] rounded-[2px] border transition-transform hover:scale-125 ${
                        LEVEL_CLASSES[day.level] ?? LEVEL_CLASSES[0]
                      }`}
                    />
                  ) : (
                    <div key={`pad-${dIdx}`} className="h-[9px] w-[9px]" />
                  )
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <p className="py-6 text-center text-xs text-neutral-500">
          Live GitHub graph temporarily unavailable —{" "}
          <a
            href="https://github.com/Firenadoed"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-300 underline underline-offset-4 hover:text-white"
          >
            view profile on GitHub
          </a>
          .
        </p>
      )}

      <div className="mt-3 flex items-center justify-between text-[11px] text-neutral-500">
        <span className="font-mono">
          {hovered
            ? `${hovered.count} contribution${hovered.count === 1 ? "" : "s"} · ${hovered.date}`
            : "Hover a square to inspect daily activity"}
        </span>
        <div className="flex items-center gap-1.5">
          <span>Less</span>
          {[0, 1, 2, 3, 4].map((lvl) => (
            <span
              key={lvl}
              className={`h-2.5 w-2.5 rounded-[2px] border ${LEVEL_CLASSES[lvl]}`}
            />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
