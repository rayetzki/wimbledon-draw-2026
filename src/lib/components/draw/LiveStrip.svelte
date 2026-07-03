<script>
  import MatchCard from "./MatchCard.svelte";

  /** @type {{ matches: import('$lib/data/matches.js').Match[] }} */
  let { matches } = $props();

  const live = $derived(matches.filter((m) => m.status === "live"));
</script>

{#if live.length}
  <div class="mb-6">
    <div class="mb-2 flex items-center gap-2">
      <span class="live-dot inline-block h-2 w-2 rounded-full bg-live"></span>
      <h2 class="text-sm font-semibold">Live now</h2>
    </div>
    <div class="flex gap-4 overflow-x-auto pb-2">
      {#each live as match (match.id)}
        <MatchCard {match} />
      {/each}
    </div>
  </div>
{/if}
