<script>
  import MatchCard from "./MatchCard.svelte";
  import { ROUNDS } from "$lib/data/matches.js";

  /** @type {{ matches: import('$lib/data/matches.js').Match[] }} */
  let { matches } = $props();

  const columns = $derived(
    ROUNDS.map((round) => ({
      round,
      items: matches.filter((m) => m.round === round),
    })).filter((c) => c.items.length)
  );
</script>

<div class="flex gap-6 overflow-x-auto pb-4">
  {#each columns as col}
    <div class="flex flex-col gap-4 shrink-0">
      <h3 class="text-xs font-semibold uppercase tracking-wide text-muted-foreground sticky top-0">
        {col.round}
      </h3>
      <div class="flex flex-col gap-4">
        {#each col.items as match (match.id)}
          <MatchCard {match} />
        {/each}
      </div>
    </div>
  {/each}
</div>
