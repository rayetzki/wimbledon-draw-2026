<script>
  import { cn } from "$lib/utils.js";
  import { tv } from "tailwind-variants";

  const badgeVariants = tv({
    base: "inline-flex items-center justify-center rounded-full border px-2 py-0.5 text-[11px] font-medium w-fit whitespace-nowrap shrink-0 gap-1",
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        secondary: "border-transparent bg-secondary text-secondary-foreground",
        outline: "text-foreground border-border",
        live: "border-transparent bg-live text-white",
        success: "border-transparent bg-emerald-600 text-white",
        muted: "border-transparent bg-muted text-muted-foreground",
      },
    },
    defaultVariants: { variant: "default" },
  });

  let { class: className = "", variant = "default", children, ...rest } = $props();
</script>

<span class={cn(badgeVariants({ variant }), className)} {...rest}>
  {@render children?.()}
</span>
