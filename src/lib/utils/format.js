export function formatTime(iso) {
  const d = new Date(iso);
  return d.toLocaleString(undefined, {
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatDay(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" });
}

export function scoreLine(match) {
  if (!match.sets?.length) return "";
  return match.sets.map((s) => `${s.p1}-${s.p2}`).join("  ");
}

export function seedLabel(player) {
  if (!player) return "";
  return player.seed ? `[${player.seed}]` : "";
}

export function flag(country) {
  const map = {
    POL: "🇵🇱", USA: "🇺🇸", ESP: "🇪🇸", HUN: "🇭🇺", GER: "🇩🇪", RUS: "🇷🇺",
    ITA: "🇮🇹", CZE: "🇨🇿", BLR: "🇧🇾", LAT: "🇱🇻", THA: "🇹🇭",
  };
  return map[country] ?? "";
}
