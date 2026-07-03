<script>
  import { cn } from "$lib/utils.js";
  let { class: className = "", children, ...rest } = $props();
</script>
<th class={cn("text-muted-foreground h-9 px-3 text-left align-middle text-xs font-medium", className)} {...rest}>
  {@render children?.()}
</th>
