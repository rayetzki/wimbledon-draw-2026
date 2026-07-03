<script>
  import { Tabs as TabsPrimitive } from "bits-ui";
  import { cn } from "$lib/utils.js";
  let { class: className = "", children, ...rest } = $props();
</script>

<TabsPrimitive.List
  class={cn(
    "bg-muted text-muted-foreground inline-flex h-10 items-center justify-center rounded-lg p-1 gap-1",
    className
  )}
  {...rest}
>
  {@render children?.()}
</TabsPrimitive.List>
