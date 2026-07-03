<script>
  import { Card, CardContent } from "$lib/components/ui/card/index.js";
  import { Badge } from "$lib/components/ui/badge/index.js";
  import { formatTime, seedLabel, flag } from "$lib/utils/format.js";

  /** @type {{ match: import('$lib/data/matches.js').Match }} */
  let { match } = $props();

  const isBye = $derived(!match.players[0] || !match.players[1]);
</script>

<Card class="w-72 shrink-0 gap-0 overflow-hidden py-0 {match.status === 'live' ? 'ring-1 ring-live/50' : ''}">
  <div class="flex items-center justify-between px-3 py-1.5 bg-muted/60 border-b">
    <span class="text-[11px] font-medium text-muted-foreground">{match.court}</span>
    {#if match.status === "live"}
      <Badge variant="live" class="gap-1">
        <span class="live-dot inline-block h-1.5 w-1.5 rounded-full bg-white"></span>
        LIVE
      </Badge>
    {:else if match.status === "final"}
      <Badge variant="muted">FINAL</Badge>
    {:else}
      <Badge variant="outline">{formatTime(match.scheduledTime)}</Badge>
    {/if}
  </div>

  <CardContent class="p-0">
    {#if isBye}
      <div class="px-3 py-6 text-center text-xs text-muted-foreground italic">
        Matchup not yet determined
      </div>
    {:else}
      {#each match.players as player, i}
        <div
          class="flex items-center justify-between gap-2 px-3 py-2 {i === 0 ? 'border-b' : ''} {match.status === 'final' && match.setsWon[i] > match.setsWon[1 - i] ? 'bg-primary/5' : ''}"
        >
          <div class="flex min-w-0 items-center gap-1.5">
            {#if match.status === "live" && match.server === i}
              <span class="text-accent text-xs leading-none" title="Serving">●</span>
            {/if}
            <span class="text-xs text-muted-foreground w-6 shrink-0">{flag(player.country)}</span>
            <span class="truncate text-sm font-medium">
              {player.name} <span class="text-muted-foreground font-normal">{seedLabel(player)}</span>
            </span>
          </div>
          {#if match.sets?.length}
            <div class="flex shrink-0 gap-1.5 font-mono text-xs tabular-nums">
              {#each match.sets as s}
                <span class={i === 0 ? (s.p1 > s.p2 ? "font-semibold" : "text-muted-foreground") : (s.p2 > s.p1 ? "font-semibold" : "text-muted-foreground")}>
                  {i === 0 ? s.p1 : s.p2}
                </span>
              {/each}
            </div>
          {/if}
        </div>
      {/each}
    {/if}
  </CardContent>
</Card>
