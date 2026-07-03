<script>
  import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "$lib/components/ui/table/index.js";
  import { Badge } from "$lib/components/ui/badge/index.js";
  import { formatTime, formatDay, scoreLine, seedLabel, flag } from "$lib/utils/format.js";

  /** @type {{ matches: import('$lib/data/matches.js').Match[] }} */
  let { matches } = $props();

  const sorted = $derived(
    [...matches]
      .filter((m) => m.players[0] && m.players[1])
      .sort((a, b) => new Date(a.scheduledTime) - new Date(b.scheduledTime))
  );

  function playerLine(p) {
    return p ? `${flag(p.country)} ${p.name} ${seedLabel(p)}`.trim() : "TBD";
  }
</script>

<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Time</TableHead>
      <TableHead>Round</TableHead>
      <TableHead>Court</TableHead>
      <TableHead>Match</TableHead>
      <TableHead>Score</TableHead>
      <TableHead>Status</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {#each sorted as match (match.id)}
      <TableRow>
        <TableCell class="whitespace-nowrap text-xs text-muted-foreground">
          {formatDay(match.scheduledTime)} · {formatTime(match.scheduledTime).split(", ").pop()}
        </TableCell>
        <TableCell class="whitespace-nowrap text-xs">{match.round}</TableCell>
        <TableCell class="whitespace-nowrap text-xs">{match.court}</TableCell>
        <TableCell class="text-sm">
          <div class="flex flex-col gap-0.5">
            <span>{playerLine(match.players[0])}</span>
            <span class="text-muted-foreground">{playerLine(match.players[1])}</span>
          </div>
        </TableCell>
        <TableCell class="whitespace-nowrap font-mono text-xs">{scoreLine(match) || "—"}</TableCell>
        <TableCell>
          {#if match.status === "live"}
            <Badge variant="live">LIVE</Badge>
          {:else if match.status === "final"}
            <Badge variant="muted">FINAL</Badge>
          {:else}
            <Badge variant="outline">Scheduled</Badge>
          {/if}
        </TableCell>
      </TableRow>
    {/each}
  </TableBody>
</Table>
