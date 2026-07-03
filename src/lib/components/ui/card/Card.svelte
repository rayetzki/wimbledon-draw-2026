<script>
  import { cn } from "$lib/utils.js";
  let { class: className = "", children, ...rest } = $props();
</script>

<div class={cn("bg-card text-card-foreground rounded-xl border shadow-sm", className)} {...rest}>
  {@render children?.()}
</div>
