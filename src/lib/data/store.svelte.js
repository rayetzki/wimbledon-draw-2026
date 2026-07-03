import { matches as seedMatches, refreshLiveMatches } from "./matches.js";

function createMatchStore() {
  let data = $state(structuredClone(seedMatches));
  let lastUpdated = $state(new Date());
  let refreshing = $state(false);
  let autoRefresh = $state(true);
  let source = $state("fallback"); // 'live' | 'fallback' — set on first successful refresh

  async function refresh() {
    refreshing = true;
    try {
      const fresh = await refreshLiveMatches();
      const { source: freshSource, ...rest } = fresh;
      data = structuredClone(rest);
      source = freshSource ?? "fallback";
      lastUpdated = new Date();
    } finally {
      refreshing = false;
    }
  }

  return {
    get data() {
      return data;
    },
    get lastUpdated() {
      return lastUpdated;
    },
    get refreshing() {
      return refreshing;
    },
    get autoRefresh() {
      return autoRefresh;
    },
    get source() {
      return source;
    },
    toggleAutoRefresh() {
      autoRefresh = !autoRefresh;
    },
    refresh,
  };
}

export const matchStore = createMatchStore();
