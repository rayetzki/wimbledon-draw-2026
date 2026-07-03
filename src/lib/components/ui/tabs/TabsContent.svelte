<script>
  import { Tabs as TabsPrimitive } from "bits-ui";
  import { cn } from "$lib/utils.js";
  let { class: className = "", value, children, ...rest } = $props();
</script>

<TabsPrimitive.Content {value} class={cn("mt-4 outline-none", className)} {...rest}>
  {@render children?.()}
</TabsPrimitive.Content>
