import { cn } from "@/lib/utils";

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("bg-gradient-to-r from-[#da1069] to-[#7B3FF2] animate-pulse rounded-md", className)}
      {...props}
    />
  );
}

export { Skeleton };
