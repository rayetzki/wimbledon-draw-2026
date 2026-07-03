<script>
  import { cn } from "$lib/utils.js";
  let { class: className = "", children, ...rest } = $props();
</script>
<td class={cn("p-3 align-middle", className)} {...rest}>
  {@render children?.()}
</td>
