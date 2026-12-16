"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { FaStar, FaBook, FaTv, FaExternalLinkAlt, FaSync } from "react-icons/fa";
import { SiMyanimelist } from "react-icons/si";

interface DailyEntry {
  id: number;
  title: string;
  image: string;
  score: number | null;
  synopsis: string | null;
  genres: string[];
  episodes?: number | null;
  chapters?: number | null;
  status: string | null;
  userScore: number | null;
  url: string;
}

interface DailyPickData {
  anime: DailyEntry | null;
  manga: DailyEntry | null;
}

async function fetchDailyPick(): Promise<DailyPickData> {
  const res = await fetch("/api/daily-pick");
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
}

function statusLabel(status: string | null): string {
  if (!status) return "—";
  return status
    .replace(/_/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function EntryCard({
  entry,
  type,
}: {
  entry: DailyEntry;
  type: "anime" | "manga";
}) {
  const isAnime = type === "anime";

  return (
    <div className="group manga-panel bg-[#F8F7F0] flex flex-col sm:flex-row overflow-hidden border-3 border-[#141412] shadow-[4px_4px_0px_0px_#141412] hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#D32F2F] transition-all duration-200 relative">
      {/* Speed lines hover */}
      <div className="absolute inset-0 manga-speed-lines opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10" />

      {/* Cover Image */}
      <a
        href={entry.url}
        target="_blank"
        rel="noopener noreferrer"
        className="relative w-full sm:w-36 h-52 sm:h-auto flex-shrink-0 overflow-hidden border-b-3 sm:border-b-0 sm:border-r-3 border-[#141412] bg-white z-20"
      >
        <Image
          src={entry.image}
          alt={entry.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 screentone-pattern opacity-10 pointer-events-none" />

        {/* Type badge */}
        <div className="absolute top-2 left-2 bg-[#D32F2F] text-white text-[9px] font-bold font-display uppercase px-1.5 py-0.5 border border-white">
          {isAnime ? "ANIME" : "MANGA"}
        </div>

        {/* User Score */}
        {entry.userScore ? (
          <div className="absolute bottom-2 right-2 bg-[#141412] text-white text-xs font-mono font-bold px-1.5 py-0.5 flex items-center gap-1 border border-[#D32F2F]">
            <FaStar size={8} className="text-yellow-400" />
            <span>{entry.userScore}/10</span>
          </div>
        ) : null}
      </a>

      {/* Info Body */}
      <div className="flex flex-col justify-between p-4 flex-1 z-20 min-w-0">
        <div>
          {/* Genres */}
          <div className="flex flex-wrap gap-1 mb-2">
            {entry.genres.slice(0, 3).map((g) => (
              <span
                key={g}
                className="bg-[#EBE9DC] text-[#141412] text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 border border-[#141412]/30"
              >
                {g}
              </span>
            ))}
          </div>

          {/* Title */}
          <a
            href={entry.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-display font-black text-base text-[#141412] uppercase leading-tight hover:text-[#D32F2F] transition-colors line-clamp-2"
          >
            {entry.title}
          </a>

          {/* Synopsis */}
          {entry.synopsis && (
            <p className="text-[11px] font-medium text-[#141412]/75 leading-relaxed mt-2 line-clamp-3">
              {entry.synopsis}
            </p>
          )}
        </div>

        {/* Stats Row */}
        <div className="mt-3 pt-3 border-t border-dashed border-[#141412]/20 flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-3 text-[11px] font-mono">
            {/* MAL Score */}
            {entry.score && (
              <div className="flex items-center gap-1 bg-[#141412] text-[#F8F7F0] px-2 py-0.5">
                <FaStar size={9} className="text-yellow-400" />
                <span className="font-bold">{Number(entry.score).toFixed(2)}</span>
                <span className="text-zinc-400 text-[9px]">MAL</span>
              </div>
            )}

            {/* Episodes / Chapters */}
            <div className="flex items-center gap-1 text-zinc-600">
              {isAnime ? <FaTv size={10} /> : <FaBook size={10} />}
              <span className="font-bold">
                {isAnime
                  ? entry.episodes
                    ? `${entry.episodes} EPS`
                    : "ONGOING"
                  : entry.chapters
                  ? `${entry.chapters} CH`
                  : "ONGOING"}
              </span>
            </div>

            {/* List Status */}
            <span className="text-[#D32F2F] font-bold uppercase text-[9px] bg-[#D32F2F]/10 px-1.5 py-0.5">
              {statusLabel(entry.status)}
            </span>
          </div>

          {/* MAL Link */}
          <a
            href={entry.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-[11px] font-display font-bold uppercase text-[#141412] hover:text-[#D32F2F] transition-colors"
          >
            <FaExternalLinkAlt size={9} />
            <span>VIEW ON MAL</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default function DailyPick() {
  const [data, setData] = useState<DailyPickData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const fetchData = async () => {
    setLoading(true);
    setError(false);
    try {
      setData(await fetchDailyPick());
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  // Initial load: state already starts as loading=true, so only async callbacks set state.
  useEffect(() => {
    let cancelled = false;

    fetchDailyPick()
      .then((json) => {
        if (!cancelled) setData(json);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="p-6 md:p-8 mt-4">
      {/* Section Header */}
      <div className="flex items-center justify-between border-b-4 border-[#141412] pb-3 mb-8">
        <div className="flex items-center gap-3">
          <span className="bg-[#D32F2F] text-white text-xs font-bold font-display px-3 py-1 border-2 border-[#141412] shadow-[2px_2px_0px_0px_#141412] flex items-center gap-1.5">
            <SiMyanimelist size={14} />
            DAILY PICKS
          </span>
          <h2 className="text-xl md:text-2xl font-black font-display tracking-wider uppercase text-[#141412]">
            ANIME & MANGA OF THE DAY
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] font-bold text-zinc-500 uppercase tracking-widest hidden sm:inline">
            FROM FIRENADO&apos;S MAL LIST
          </span>
          <button
            onClick={fetchData}
            disabled={loading}
            className="p-1.5 border-2 border-[#141412] bg-white text-[#141412] hover:bg-[#D32F2F] hover:text-white transition-all shadow-[2px_2px_0px_0px_#141412] disabled:opacity-40"
            title="Refresh"
          >
            <FaSync size={12} className={loading ? "animate-spin" : ""} />
          </button>
        </div>
      </div>

      {/* Date Badge */}
      <div className="mb-6 flex items-center gap-2">
        <div className="bg-[#141412] text-[#F8F7F0] px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest border-2 border-[#141412] shadow-[2px_2px_0px_0px_#D32F2F]">
          {today}
        </div>
        <div className="flex-1 h-px bg-[#141412]/20" />
        <a
          href="https://myanimelist.net/profile/Firenado"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-zinc-500 hover:text-[#D32F2F] transition-colors uppercase"
        >
          <SiMyanimelist size={12} />
          <span>MAL PROFILE</span>
        </a>
      </div>

      {/* Cards */}
      {loading ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[0, 1].map((i) => (
            <div
              key={i}
              className="manga-panel bg-[#F8F7F0] h-52 border-3 border-[#141412] shadow-[4px_4px_0px_0px_#141412] flex items-center justify-center"
            >
              <div className="flex flex-col items-center gap-3 text-[#141412]/40">
                <FaSync size={20} className="animate-spin text-[#D32F2F]" />
                <span className="font-display font-bold text-xs uppercase tracking-widest">
                  FETCHING FROM MAL...
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="manga-panel bg-white p-8 text-center border-3 border-[#141412] shadow-[4px_4px_0px_0px_#141412]">
          <p className="font-display font-black text-lg uppercase text-[#D32F2F] mb-2">
            FAILED TO LOAD
          </p>
          <p className="font-mono text-xs text-zinc-500 mb-4">
            Could not reach the MyAnimeList API. Check your connection or try again.
          </p>
          <button
            onClick={fetchData}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#141412] text-white font-display font-bold text-xs uppercase tracking-wider border-2 border-[#141412] hover:bg-[#D32F2F] transition-all shadow-[2px_2px_0px_0px_#141412]"
          >
            <FaSync size={11} />
            RETRY
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Anime of the Day */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <FaTv size={12} className="text-[#D32F2F]" />
              <h3 className="font-display font-black text-sm uppercase tracking-widest text-[#141412]">
                ANIME OF THE DAY
              </h3>
            </div>
            {data?.anime ? (
              <EntryCard entry={data.anime} type="anime" />
            ) : (
              <div className="manga-panel bg-white p-6 text-center border-3 border-[#141412] shadow-[3px_3px_0px_0px_#141412]">
                <p className="font-mono text-xs text-zinc-500 uppercase">No anime found in list</p>
              </div>
            )}
          </div>

          {/* Manga of the Day */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <FaBook size={12} className="text-[#D32F2F]" />
              <h3 className="font-display font-black text-sm uppercase tracking-widest text-[#141412]">
                MANGA OF THE DAY
              </h3>
            </div>
            {data?.manga ? (
              <EntryCard entry={data.manga} type="manga" />
            ) : (
              <div className="manga-panel bg-white p-6 text-center border-3 border-[#141412] shadow-[3px_3px_0px_0px_#141412]">
                <p className="font-mono text-xs text-zinc-500 uppercase">No manga found in list</p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
