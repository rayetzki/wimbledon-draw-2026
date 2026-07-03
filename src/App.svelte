<script>
  import { onMount } from "svelte";
  import { Tabs, TabsList, TabsTrigger, TabsContent } from "$lib/components/ui/tabs/index.js";
  import { Button } from "$lib/components/ui/button/index.js";
  import LiveStrip from "$lib/components/draw/LiveStrip.svelte";
  import Bracket from "$lib/components/draw/Bracket.svelte";
  import Schedule from "$lib/components/draw/Schedule.svelte";
  import { matchStore } from "$lib/data/store.svelte.js";
  import { CURRENT_ROUND } from "$lib/data/matches.js";

  const POLL_MS = 60_000; // refetch latest scores every 1 minute

  let tour = $state("men");
  let view = $state("draw");

  onMount(() => {
    matchStore.refresh(); // get real data immediately, don't wait for the first 60s tick
    const interval = setInterval(() => {
      if (matchStore.autoRefresh) matchStore.refresh();
    }, POLL_MS);
    return () => clearInterval(interval);
  });
</script>

<div class="min-h-screen bg-background">
  <header class="border-b bg-wimbledon-purple/95 text-white">
    <div class="mx-auto max-w-6xl px-4 py-5">
      <p class="text-xs uppercase tracking-[0.2em] text-white/70">The Championships 2026</p>
      <h1 class="text-2xl font-bold tracking-tight">Wimbledon Draw</h1>
      <p class="mt-1 text-sm text-white/70">Currently in progress: {CURRENT_ROUND}</p>
    </div>
  </header>

  <main class="mx-auto max-w-6xl px-4 py-6">
    <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
      <Tabs bind:value={tour}>
        <TabsList>
          <TabsTrigger value="men">Men's Singles</TabsTrigger>
          <TabsTrigger value="women">Women's Singles</TabsTrigger>
        </TabsList>
      </Tabs>

      <div class="flex items-center gap-3">
        <span
          class="rounded-full px-2 py-0.5 text-[11px] font-medium {matchStore.source === 'live' ? 'bg-emerald-600/10 text-emerald-700' : 'bg-muted text-muted-foreground'}"
          title={matchStore.source === "live" ? "Live data from ESPN's public scoreboard" : "Showing fallback/seed data — live fetch unavailable"}
        >
          {matchStore.source === "live" ? "● Live data" : "○ Fallback data"}
        </span>
        <button
          class="flex items-center gap-1.5 text-xs text-muted-foreground cursor-pointer select-none"
          onclick={() => matchStore.toggleAutoRefresh()}
          title="Toggle auto-refresh (every 1 minute)"
        >
          <span
            class="inline-block h-1.5 w-1.5 rounded-full {matchStore.autoRefresh ? 'bg-live live-dot' : 'bg-muted-foreground/40'}"
          ></span>
          {matchStore.autoRefresh ? "Updates every 1 min" : "Auto-refresh off"}
        </button>
        <span class="text-xs text-muted-foreground">
          Updated {matchStore.lastUpdated.toLocaleTimeString()}
        </span>
        <Button variant="outline" size="sm" onclick={() => matchStore.refresh()} disabled={matchStore.refreshing}>
          {matchStore.refreshing ? "Refreshing…" : "Refresh now"}
        </Button>
      </div>
    </div>

    <Tabs bind:value={view} class="mb-4">
      <TabsList>
        <TabsTrigger value="draw">Draw</TabsTrigger>
        <TabsTrigger value="schedule">Order of Play</TabsTrigger>
      </TabsList>
    </Tabs>

    <LiveStrip matches={matchStore.data[tour]} />

    {#if view === "draw"}
      <Bracket matches={matchStore.data[tour]} />
    {:else}
      <Schedule matches={matchStore.data[tour]} />
    {/if}

    <p class="mt-8 text-xs text-muted-foreground">
      Live scores are fetched from ESPN's public tennis scoreboard (no API key required) and
      refresh automatically every 60 seconds. This is an unofficial, undocumented endpoint —
      if it's ever unreachable or rate-limited, this page falls back to the last known data
      rather than showing a blank screen. Quarterfinal, semifinal, and final slots show as TBD
      until those matchups are decided. See <code>src/lib/data/espn.js</code> to swap in a
      paid provider if you need a guaranteed SLA.
    </p>
  </main>
</div>
