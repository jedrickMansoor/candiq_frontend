import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface SkeletonTextProps {
  lines?: number;
  className?: string;
  /** Classes applied to each skeleton bar, e.g. "h-9 rounded-full" for button placeholders. */
  barClassName?: string;
}

export function SkeletonText({
  lines = 3,
  className,
  barClassName,
}: SkeletonTextProps) {
  return (
    <div className={cn("flex w-full max-w-xs flex-col gap-2", className)}>
      {Array.from({ length: lines }).map((_, index) => (
        <Skeleton
          key={index}
          className={cn(
            "h-4",
            lines > 1 && index === lines - 1 ? "w-3/4" : "w-full",
            barClassName,
          )}
        />
      ))}
    </div>
  );
}
