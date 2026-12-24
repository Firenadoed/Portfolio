import { NextResponse } from "next/server";

const GITHUB_USERNAME = "Firenadoed";

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

async function fetchFromGithubPublic(): Promise<{
  total: number;
  contributions: ContributionDay[];
} | null> {
  const res = await fetch(
    `https://github.com/users/${GITHUB_USERNAME}/contributions`,
    {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; PortfolioBot/1.0)",
        Accept: "text/html",
      },
      next: { revalidate: 1800 },
    }
  );

  if (!res.ok) return null;
  const html = await res.text();

  // Map tooltip id -> exact daily count
  const countsById = new Map<string, number>();
  const tooltipRegex =
    /<tool-tip[^>]*for="(contribution-day-component-[^"]+)"[^>]*>([^<]+)<\/tool-tip>/g;
  let ttMatch: RegExpExecArray | null;
  while ((ttMatch = tooltipRegex.exec(html)) !== null) {
    const id = ttMatch[1];
    const text = ttMatch[2].trim();
    const numMatch = text.match(/^(\d+)\s+contribution/);
    countsById.set(id, numMatch ? Number(numMatch[1]) : 0);
  }

  // Parse every calendar day cell
  const days: ContributionDay[] = [];
  const tdRegex = /<td[^>]*class="ContributionCalendar-day"[^>]*>/g;
  let tdMatch: RegExpExecArray | null;
  while ((tdMatch = tdRegex.exec(html)) !== null) {
    const tag = tdMatch[0];
    const dateMatch = tag.match(/data-date="(\d{4}-\d{2}-\d{2})"/);
    const levelMatch = tag.match(/data-level="([0-4])"/);
    const idMatch = tag.match(/id="(contribution-day-component-[^"]+)"/);
    if (!dateMatch || !levelMatch) continue;

    const level = Number(levelMatch[1]) as 0 | 1 | 2 | 3 | 4;
    const count = idMatch ? (countsById.get(idMatch[1]) ?? 0) : 0;
    days.push({
      date: dateMatch[1],
      count,
      level,
    });
  }

  if (days.length === 0) return null;

  // Sort chronologically (GitHub table renders row-by-row by weekday)
  days.sort((a, b) => a.date.localeCompare(b.date));

  const totalHeaderMatch = html.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i);
  const total = totalHeaderMatch
    ? Number(totalHeaderMatch[1].replace(/,/g, ""))
    : days.reduce((sum, d) => sum + d.count, 0);

  return { total, contributions: days };
}

export async function GET() {
  try {
    const live = await fetchFromGithubPublic();
    if (live) {
      return NextResponse.json({
        username: GITHUB_USERNAME,
        total: live.total,
        contributions: live.contributions,
      });
    }

    // Fallback to third-party proxy if GitHub HTML structure changes
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`,
      { next: { revalidate: 1800 } }
    );
    if (!res.ok) throw new Error(`Upstream status ${res.status}`);

    const data = await res.json();
    const contributions: ContributionDay[] = Array.isArray(data.contributions)
      ? data.contributions
      : [];
    const total =
      typeof data.total?.lastYear === "number"
        ? data.total.lastYear
        : contributions.reduce((sum, day) => sum + (day.count || 0), 0);

    return NextResponse.json({
      username: GITHUB_USERNAME,
      total,
      contributions,
    });
  } catch {
    return NextResponse.json(
      {
        username: GITHUB_USERNAME,
        total: 0,
        contributions: [],
        error: "Unable to load live contributions right now.",
      },
      { status: 200 }
    );
  }
}
