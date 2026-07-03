// Live data source: ESPN's public (but UNOFFICIAL / undocumented) scoreboard API.
// https://site.api.espn.com/apis/site/v2/sports/tennis/{atp|wta}/scoreboard
//
// Important caveats (please read before relying on this in production):
//  - This endpoint is not an official ESPN product. It can change shape, rate-limit,
//    or disappear without notice. It requires no API key, which is why it's used here
//    as a genuinely-free default — but "free and undocumented" means "not guaranteed".
//  - It appears to be cached aggressively on ESPN's CDN. We append a cache-busting
//    query param and request a date range, but you may still occasionally see a
//    slightly stale window. If you need guaranteed freshness/SLA, swap this module
//    for a paid provider (e.g. RapidAPI's Tennis API, SportsDataIO) — everything else
//    in the app (store, polling, UI) stays the same, since they all just call
//    `fetchWimbledonMatches()` and consume the same { men, women } shape.

const ATP_URL = "https://site.api.espn.com/apis/site/v2/sports/tennis/atp/scoreboard";
const WTA_URL = "https://site.api.espn.com/apis/site/v2/sports/tennis/wta/scoreboard";

// Wimbledon 2026 runs roughly June 29 – July 12. Requesting the whole window (rather
// than just "today") means matches already finished this fortnight still show up
// correctly in the Draw view, not just in Order of Play.
const TOURNAMENT_DATE_RANGE = "20260629-20260712";

async function fetchScoreboard(url) {
  const scoreUrl = new URL(url);
  scoreUrl.searchParams.set('dates', TOURNAMENT_DATE_RANGE);
  scoreUrl.searchParams.set('_', Date.now().toString()); // busts cache
  const res = await fetch(url, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`ESPN scoreboard request failed: ${res.status}`);
  return res.json();
}

function mapStatus(statusType) {
  if (!statusType) return "scheduled";
  if (statusType.state === "in") return "live";
  if (statusType.state === "post") return "final";
  return "scheduled";
}

function mapPlayer(competitor) {
  if (!competitor?.athlete) return null;
  return {
    id: competitor.id,
    name: competitor.athlete.fullName ?? competitor.athlete.displayName,
    country: competitor.athlete.flag?.alt ?? "",
    countryCode: null,
    seed: undefined,
  };
}

/** Converts ESPN's per-competitor linescores into our {p1,p2} set list. */
function mapSets(competitors) {
  // competitors[0] and [1] both carry a linescores array of equal length (one per set played).
  const a = competitors[0]?.linescores ?? [];
  const b = competitors[1]?.linescores ?? [];
  const len = Math.max(a.length, b.length);
  const sets = [];
  for (let i = 0; i < len; i++) {
    sets.push({ p1: a[i]?.value ?? 0, p2: b[i]?.value ?? 0 });
  }
  return sets;
}

function setsWonFor(sets) {
  let p1 = 0;
  let p2 = 0;
  for (const s of sets) {
    if (s.p1 > s.p2) p1++;
    else if (s.p2 > s.p1) p2++;
  }
  return [p1, p2];
}

function mapCompetitionToMatch(competition, tournamentName) {
  const competitors = competition.competitors ?? [];
  // ESPN orders by homeAway; normalize to [home, away] => [p1, p2]
  const home = competitors.find((c) => c.homeAway === "home") ?? competitors[0];
  const away = competitors.find((c) => c.homeAway === "away") ?? competitors[1];
  const ordered = [home, away];

  const sets = mapSets(ordered);

  return {
    id: `espn-${competition.id}`,
    round: competition.round?.displayName ?? "Unknown Round",
    court: competition.venue?.court || tournamentName,
    scheduledTime: competition.date,
    status: mapStatus(competition.status?.type),
    players: [mapPlayer(ordered[0]), mapPlayer(ordered[1])],
    sets,
    setsWon: setsWonFor(sets),
    server: undefined, // ESPN's public scoreboard doesn't expose current-server info
  };
}

function extractWimbledon(scoreboardJson) {
  const men = [];
  const women = [];

  const events = scoreboardJson?.events ?? [];
  for (const event of events) {
    const name = (event.name || event.shortName || "").toLowerCase();
    if (!name.includes("wimbledon")) continue;

    for (const group of event.groupings ?? []) {
      const label = group.grouping?.displayName ?? "";
      const bucket = label.toLowerCase().includes("women")
        ? women
        : label.toLowerCase().includes("men")
          ? men
          : null;
      if (!bucket) continue; // skip doubles/mixed for the singles draw view

      for (const competition of group.competitions ?? []) {
        bucket.push(mapCompetitionToMatch(competition, event.shortName ?? event.name));
      }
    }
  }
  return { men, women };
}

/**
 * Fetches live ATP + WTA scoreboards and extracts Wimbledon singles matches.
 * Throws if both requests fail; returns { men: [], women: [] } if no Wimbledon
 * matches are found in the window (e.g. the tournament hasn't started/has ended).
 */
export async function fetchWimbledonMatches() {
  const [atp, wta] = await Promise.allSettled([
    fetchScoreboard(ATP_URL),
    fetchScoreboard(WTA_URL),
  ]);

  if (atp.status === "rejected" && wta.status === "rejected") {
    throw new Error("Both ATP and WTA scoreboard requests failed");
  }

  const menSide = atp.status === "fulfilled" ? extractWimbledon(atp.value) : { men: [], women: [] };
  const womenSide = wta.status === "fulfilled" ? extractWimbledon(wta.value) : { men: [], women: [] };

  return {
    men: menSide.men.length ? menSide.men : womenSide.men,
    women: womenSide.women.length ? womenSide.women : menSide.women,
  };
}
