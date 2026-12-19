import type { ReactNode } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { SkeletonAvatar } from "@/components/common/skeleton-avatar";
import { cn } from "@/lib/utils";

export type SkeletonTableColumn =
  | string
  | {
      /** Tailwind width class for the column, e.g. "flex-1", "w-24". */
      width?: string;
      /** Number of text bars (default 1). Ignored when avatar/content is set. */
      lines?: number;
      /** Classes applied to each text bar. */
      barClassName?: string;
      /** Render an avatar circle with two text lines. */
      avatar?: boolean;
      avatarClassName?: string;
      nameClassName?: string;
      subClassName?: string;
      /** Fully custom cell content; overrides everything else. */
      content?: ReactNode;
    };

interface SkeletonTableProps {
  rows?: number;
  /** Column definitions — a width string ("flex-1", "w-24") or a config object. */
  columns?: SkeletonTableColumn[];
  /** Render a header row of skeleton bars above the body rows. */
  header?: boolean;
  /** Classes applied to each header bar. */
  headerLineClassName?: string;
  /** Classes applied to every body row. */
  rowClassName?: string;
  /** Classes applied to every cell wrapper. */
  cellClassName?: string;
  className?: string;
}

function normalizeColumn(column: SkeletonTableColumn) {
  if (typeof column === "string") {
    return { width: column };
  }
  return column;
}

function SkeletonCell({ column }: { column: SkeletonTableColumn }) {
  const config = normalizeColumn(column);

  if (config.content) {
    return <>{config.content}</>;
  }

  if (config.avatar) {
    return (
      <SkeletonAvatar
        avatarClassName={config.avatarClassName ?? "size-9"}
        nameClassName={config.nameClassName ?? "h-3.5 w-28"}
        subClassName={config.subClassName ?? "h-3 w-20"}
        gapClassName="gap-3"
      />
    );
  }

  const lines = Math.max(1, config.lines ?? 1);
  return (
    <div className="flex w-full flex-col gap-1.5">
      {Array.from({ length: lines }).map((_, index) => (
        <Skeleton
          key={index}
          className={cn(
            "h-4",
            config.barClassName,
            lines > 1 && index === lines - 1 ? "w-3/4" : "w-full",
          )}
        />
      ))}
    </div>
  );
}

export function SkeletonTable({
  rows = 5,
  columns = ["flex-1", "w-24", "w-20"],
  header = false,
  headerLineClassName = "h-4",
  rowClassName,
  cellClassName,
  className,
}: SkeletonTableProps) {
  return (
    <div className={cn("flex w-full flex-col gap-4", className)}>
      {header && (
        <div className={cn("flex items-center gap-4", rowClassName)}>
          {columns.map((column, columnIndex) => {
            const config = normalizeColumn(column);
            return (
              <div
                key={`header-${columnIndex}`}
                className={cn("flex items-center", config.width, cellClassName)}
              >
                <Skeleton className={cn("w-full", headerLineClassName)} />
              </div>
            );
          })}
        </div>
      )}
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div
          className={cn("flex items-center gap-4", rowClassName)}
          key={rowIndex}
        >
          {columns.map((column, columnIndex) => {
            const config = normalizeColumn(column);
            return (
              <div
                key={columnIndex}
                className={cn("flex items-center", config.width, cellClassName)}
              >
                <SkeletonCell column={column} />
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
