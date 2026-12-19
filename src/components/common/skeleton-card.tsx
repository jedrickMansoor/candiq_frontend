import type { ReactNode } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface SkeletonCardProps {
  className?: string;
  /** Classes for the CardContent wrapper. */
  contentClassName?: string;
  /** Number of skeleton bars in the header area. */
  headerLines?: number;
  /** Classes applied to each header bar. */
  headerLineClassName?: string;
  /** Number of skeleton bars in the body area. */
  bodyLines?: number;
  /** Classes applied to each body bar. */
  bodyLineClassName?: string;
  /** When set, renders a media/image placeholder block with these classes. */
  mediaClassName?: string;
  /** Fully custom body content; overrides bodyLines/media. */
  children?: ReactNode;
}

export function SkeletonCard({
  className,
  contentClassName,
  headerLines = 0,
  headerLineClassName = "h-4",
  bodyLines = 0,
  bodyLineClassName = "h-4",
  mediaClassName,
  children,
}: SkeletonCardProps) {
  return (
    <Card className={className}>
      {headerLines > 0 && (
        <CardHeader className="space-y-2">
          {Array.from({ length: headerLines }).map((_, index) => (
            <Skeleton
              key={index}
              className={cn(
                headerLineClassName,
                headerLines > 1 && index === headerLines - 1
                  ? "w-3/4"
                  : "w-full",
              )}
            />
          ))}
        </CardHeader>
      )}
      <CardContent className={cn("pt-0", contentClassName)}>
        {children ?? (
          <>
            {mediaClassName && <Skeleton className={mediaClassName} />}
            {bodyLines > 0 && (
              <div className="mt-4 flex flex-col gap-2">
                {Array.from({ length: bodyLines }).map((_, index) => (
                  <Skeleton
                    key={index}
                    className={cn(
                      bodyLineClassName,
                      bodyLines > 1 && index === bodyLines - 1
                        ? "w-3/4"
                        : "w-full",
                    )}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
