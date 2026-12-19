import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface SkeletonAvatarProps {
  className?: string;
  /** Classes for the circular avatar placeholder. */
  avatarClassName?: string;
  /** Classes for the primary text line. */
  nameClassName?: string;
  /** Classes for the secondary text line. */
  subClassName?: string;
  /** Gap between avatar and text, e.g. "gap-3". */
  gapClassName?: string;
}

export function SkeletonAvatar({
  className,
  avatarClassName = "size-10",
  nameClassName = "h-4 w-[150px]",
  subClassName = "h-4 w-[100px]",
  gapClassName = "gap-4",
}: SkeletonAvatarProps) {
  return (
    <div className={cn("flex w-fit items-center", gapClassName, className)}>
      <Skeleton className={cn("shrink-0 rounded-full", avatarClassName)} />
      <div className="grid gap-2">
        <Skeleton className={nameClassName} />
        <Skeleton className={subClassName} />
      </div>
    </div>
  );
}
