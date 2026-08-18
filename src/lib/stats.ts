import "server-only";

/* ------------------------------------------------------------------
   Live coding stats.

   Two public sources, both the ones the profiles themselves use:

   • LeetCode GraphQL  — always current, updates the moment a problem
     is accepted.
   • Codolio API       — the aggregate across every platform Mayur has
     connected (CodeChef, GeeksforGeeks, Coding Ninjas, HackerRank).
     Codolio re-syncs each platform on its own schedule.

   The LeetCode figure from Codolio can lag its own API, so the live
   LeetCode number wins and the displayed total is the sum of what is
   actually shown — the arithmetic on the page always adds up.

   Revalidated hourly. If either request fails the page still renders,
   using the last verified snapshot below.
------------------------------------------------------------------ */

const REVALIDATE = 3600;

const LEETCODE_USER = "mjalan";
const CODOLIO_KEY = "0r3HeHQi";

const UA =
  "Mozilla/5.0 (compatible; mayurjalan-portfolio/1.0; +https://mayurjalan.vercel.app)";

/** Last verified snapshot — the floor the page falls back to. */
const FALLBACK: CodingStats = {
  total: 371,
  platforms: [
    { name: "LeetCode", count: 160 },
    { name: "CodeChef", count: 129 },
    { name: "Coding Ninjas", count: 93 },
    { name: "GeeksforGeeks", count: 18 },
    { name: "HackerRank", count: 10 },
  ],
  leetcode: { total: 160, easy: 49, medium: 97, hard: 14 },
  live: false,
};

export type CodingStats = {
  /** Sum of the platform counts shown */
  total: number;
  platforms: { name: string; count: number }[];
  leetcode: { total: number; easy: number; medium: number; hard: number };
  /** False when we fell back to the snapshot */
  live: boolean;
};

/** Codolio's platform ids → the names people recognise. */
const PLATFORM_LABELS: Record<string, string> = {
  leetcode: "LeetCode",
  codechef: "CodeChef",
  codestudio: "Coding Ninjas",
  geeksforgeeks: "GeeksforGeeks",
  hackerrank: "HackerRank",
};

const ORDER = [
  "LeetCode",
  "CodeChef",
  "Coding Ninjas",
  "GeeksforGeeks",
  "HackerRank",
];

async function fetchLeetCode() {
  const res = await fetch("https://leetcode.com/graphql", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Referer: `https://leetcode.com/u/${LEETCODE_USER}/`,
    },
    body: JSON.stringify({
      query: `query u($username: String!) {
        matchedUser(username: $username) {
          submitStatsGlobal { acSubmissionNum { difficulty count } }
        }
      }`,
      variables: { username: LEETCODE_USER },
    }),
    next: { revalidate: REVALIDATE },
  });

  if (!res.ok) throw new Error(`LeetCode ${res.status}`);

  const json = (await res.json()) as {
    data?: {
      matchedUser?: {
        submitStatsGlobal?: {
          acSubmissionNum?: { difficulty: string; count: number }[];
        };
      };
    };
  };

  const rows = json.data?.matchedUser?.submitStatsGlobal?.acSubmissionNum;
  if (!rows?.length) throw new Error("LeetCode: no stats");

  const pick = (d: string) =>
    rows.find((r) => r.difficulty === d)?.count ?? 0;

  return {
    total: pick("All"),
    easy: pick("Easy"),
    medium: pick("Medium"),
    hard: pick("Hard"),
  };
}

async function fetchCodolio() {
  const res = await fetch(
    `https://api.codolio.com/profile?userKey=${CODOLIO_KEY}`,
    {
      // Codolio rejects requests without a browser UA.
      headers: { "User-Agent": UA, Accept: "application/json" },
      next: { revalidate: REVALIDATE },
    },
  );

  if (!res.ok) throw new Error(`Codolio ${res.status}`);

  const json = (await res.json()) as {
    data?: {
      platformProfiles?: {
        platformProfiles?: {
          platform?: string;
          totalQuestionStats?: { totalQuestionCounts?: number };
        }[];
      };
    };
  };

  const rows = json.data?.platformProfiles?.platformProfiles;
  if (!rows?.length) throw new Error("Codolio: no platforms");

  return rows
    .map((p) => ({
      name: PLATFORM_LABELS[p.platform ?? ""] ?? p.platform ?? "",
      count: p.totalQuestionStats?.totalQuestionCounts ?? 0,
    }))
    .filter((p) => p.name && p.count > 0);
}

export async function getCodingStats(): Promise<CodingStats> {
  try {
    // Settled, not all: one source going down must not discard the other.
    const [lc, cd] = await Promise.allSettled([
      fetchLeetCode(),
      fetchCodolio(),
    ]);

    if (lc.status === "rejected" && cd.status === "rejected") return FALLBACK;

    const leetcode = lc.status === "fulfilled" ? lc.value : FALLBACK.leetcode;
    const codolio =
      cd.status === "fulfilled" ? cd.value : FALLBACK.platforms;

    // LeetCode's own API is authoritative for LeetCode.
    const platforms = codolio.map((p) =>
      p.name === "LeetCode" ? { ...p, count: leetcode.total } : p,
    );

    if (!platforms.some((p) => p.name === "LeetCode")) {
      platforms.unshift({ name: "LeetCode", count: leetcode.total });
    }

    platforms.sort((a, b) => {
      const ia = ORDER.indexOf(a.name);
      const ib = ORDER.indexOf(b.name);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    });

    return {
      total: platforms.reduce((sum, p) => sum + p.count, 0),
      platforms,
      leetcode,
      // Only claim "live" when both sources actually answered.
      live: lc.status === "fulfilled" && cd.status === "fulfilled",
    };
  } catch {
    // Never let a third-party outage break the page.
    return FALLBACK;
  }
}
