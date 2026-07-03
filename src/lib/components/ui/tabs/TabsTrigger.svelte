<script>
  import { Tabs as TabsPrimitive } from "bits-ui";
  import { cn } from "$lib/utils.js";
  let { class: className = "", value, children, ...rest } = $props();
</script>

<TabsPrimitive.Trigger
  {value}
  class={cn(
    "data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm",
    "inline-flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-all cursor-pointer disabled:pointer-events-none disabled:opacity-50",
    className
  )}
  {...rest}
>
  {@render children?.()}
</TabsPrimitive.Trigger>
