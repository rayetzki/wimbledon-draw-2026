<script>
  import { cn } from "$lib/utils.js";
  let { class: className = "", children, ...rest } = $props();
</script>
<tr class={cn("border-b transition-colors hover:bg-muted/50", className)} {...rest}>
  {@render children?.()}
</tr>
