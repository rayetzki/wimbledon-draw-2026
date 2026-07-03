<script>
  import { cn } from "$lib/utils.js";
  let { class: className = "", children, ...rest } = $props();
</script>

<p class={cn("text-muted-foreground text-xs", className)} {...rest}>
  {@render children?.()}
</p>
