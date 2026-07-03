// Wimbledon 2026 — data module.
//
// `matches` below is a seed/fallback dataset reflecting real, verified Round of 16
// results/status as of Fri Jul 3, 2026. `refreshLiveMatches()` fetches real live data
// from ESPN's public scoreboard (see espn.js) and falls back to this seed data if that
// request fails or returns nothing — the screen never goes blank.

import { fetchWimbledonMatches } from "./espn.js";

export const ROUNDS = [
  "Round of 128",
  "Round of 64",
  "Round of 32",
  "Round of 16",
  "Quarterfinal",
  "Semifinal",
  "Final",
];

// The current live round of the tournament.
export const CURRENT_ROUND = "Round of 16";

function set(p1, p2) {
  return { p1, p2 };
}

/** @typedef {{ id:string, name:string, seed?:number, country:string }} Player */
/** @typedef {{
 *   id:string, round:string, court:string, scheduledTime:string,
 *   status:'scheduled'|'live'|'final',
 *   players:[Player,Player], sets:{p1:number,p2:number}[], setsWon:[number,number],
 *   server?:0|1
 * }} Match */

/** @type {Record<'men'|'women', Match[]>} */
export const matches = {
  men: [
    {
      id: "m-r16-1",
      round: "Round of 16",
      court: "Centre Court",
      scheduledTime: "2026-07-03T13:55:00Z",
      status: "live",
      players: [
        { id: "HUR", name: "Hubert Hurkacz", seed: 7, country: "POL" },
        { id: "PAU", name: "Tommy Paul", seed: 13, country: "USA" },
      ],
      sets: [set(4, 6), set(7, 6), set(4, 5)],
      setsWon: [1, 1],
      server: 1,
    },
    {
      id: "m-r16-2",
      round: "Round of 16",
      court: "Court 1",
      scheduledTime: "2026-07-03T14:50:00Z",
      status: "live",
      players: [
        { id: "DAV", name: "Alejandro Davidovich Fokina", seed: 19, country: "ESP" },
        { id: "FUC", name: "Marton Fucsovics", country: "HUN" },
      ],
      sets: [set(7, 6), set(4, 1)],
      setsWon: [1, 0],
      server: 0,
    },
    {
      id: "m-r16-3",
      round: "Round of 16",
      court: "Court 2",
      scheduledTime: "2026-07-03T13:15:00Z",
      status: "final",
      players: [
        { id: "STR", name: "Jan-Lennard Struff", country: "GER" },
        { id: "MED", name: "Daniil Medvedev", seed: 4, country: "RUS" },
      ],
      sets: [set(7, 6), set(7, 6), set(7, 5)],
      setsWon: [3, 0],
    },
    {
      id: "m-r16-4",
      round: "Round of 16",
      court: "Court 3",
      scheduledTime: "2026-07-03T13:40:00Z",
      status: "final",
      players: [
        { id: "SIN", name: "Jannik Sinner", seed: 1, country: "ITA" },
        { id: "BRO", name: "Jenson Brooksby", country: "USA" },
      ],
      sets: [set(6, 4), set(6, 3), set(6, 4)],
      setsWon: [3, 0],
    },
    // Later rounds are not yet determined — shown as TBD placeholders in the UI.
    { id: "m-qf-1", round: "Quarterfinal", court: "TBD", scheduledTime: "2026-07-06T12:00:00Z", status: "scheduled", players: [null, null], sets: [], setsWon: [0, 0] },
    { id: "m-qf-2", round: "Quarterfinal", court: "TBD", scheduledTime: "2026-07-06T12:00:00Z", status: "scheduled", players: [null, null], sets: [], setsWon: [0, 0] },
    { id: "m-sf-1", round: "Semifinal", court: "Centre Court", scheduledTime: "2026-07-10T13:00:00Z", status: "scheduled", players: [null, null], sets: [], setsWon: [0, 0] },
    { id: "m-final", round: "Final", court: "Centre Court", scheduledTime: "2026-07-12T14:00:00Z", status: "scheduled", players: [null, null], sets: [], setsWon: [0, 0] },
  ],
  women: [
    {
      id: "w-r16-1",
      round: "Round of 16",
      court: "Court 18",
      scheduledTime: "2026-07-03T14:50:00Z",
      status: "live",
      players: [
        { id: "BAR", name: "Nikola Bartunkova", country: "CZE" },
        { id: "KRE", name: "Barbora Krejcikova", seed: 15, country: "CZE" },
      ],
      sets: [set(1, 1)],
      setsWon: [0, 0],
      server: 0,
    },
    {
      id: "w-r16-2",
      round: "Round of 16",
      court: "Centre Court",
      scheduledTime: "2026-07-03T16:15:00Z",
      status: "scheduled",
      players: [
        { id: "SAB", name: "Aryna Sabalenka", seed: 1, country: "BLR" },
        { id: "OST", name: "Jelena Ostapenko", seed: 18, country: "LAT" },
      ],
      sets: [],
      setsWon: [0, 0],
    },
    {
      id: "w-r16-3",
      round: "Round of 16",
      court: "Court 1",
      scheduledTime: "2026-07-03T16:20:00Z",
      status: "scheduled",
      players: [
        { id: "LIU", name: "Claire Liu", country: "USA" },
        { id: "GAU", name: "Coco Gauff", seed: 2, country: "USA" },
      ],
      sets: [],
      setsWon: [0, 0],
    },
    {
      id: "w-r16-4",
      round: "Round of 16",
      court: "Court 2",
      scheduledTime: "2026-07-03T16:20:00Z",
      status: "scheduled",
      players: [
        { id: "MUC", name: "Karolina Muchova", seed: 11, country: "CZE" },
        { id: "SAW", name: "Mananchaya Sawangkaew", country: "THA" },
      ],
      sets: [],
      setsWon: [0, 0],
    },
    { id: "w-qf-1", round: "Quarterfinal", court: "TBD", scheduledTime: "2026-07-07T12:00:00Z", status: "scheduled", players: [null, null], sets: [], setsWon: [0, 0] },
    { id: "w-qf-2", round: "Quarterfinal", court: "TBD", scheduledTime: "2026-07-07T12:00:00Z", status: "scheduled", players: [null, null], sets: [], setsWon: [0, 0] },
    { id: "w-sf-1", round: "Semifinal", court: "Centre Court", scheduledTime: "2026-07-09T13:00:00Z", status: "scheduled", players: [null, null], sets: [], setsWon: [0, 0] },
    { id: "w-final", round: "Final", court: "Centre Court", scheduledTime: "2026-07-11T14:00:00Z", status: "scheduled", players: [null, null], sets: [], setsWon: [0, 0] },
  ],
};

/**
 * Live match data. Tries the real ESPN feed first; falls back to the last-known-good
 * seed data (never blanks the screen) if the network request fails, is blocked by
 * CORS in your deployment environment, or simply returns no Wimbledon matches for
 * the requested window (e.g. off-season).
 */
export async function refreshLiveMatches() {
  try {
    const live = await fetchWimbledonMatches();
    const hasAnyMatches = live.men.length > 0 || live.women.length > 0;
    if (hasAnyMatches) return { ...live, source: "live" };
    console.warn("[wimbledon-draw] ESPN feed returned no Wimbledon matches — keeping last known data.");
    return { ...matches, source: "fallback" };
  } catch (err) {
    console.warn("[wimbledon-draw] Live fetch failed, falling back to seed data:", err);
    return { ...matches, source: "fallback" };
  }
}
