import type { ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

interface IntegrationCardProps {
  icon: string;
  title: string;
  description?: string;
  action?: ReactNode;
  children?: ReactNode;
  loading?: boolean;
  className?: string;
}

export function IntegrationCard({
  icon,
  title,
  description,
  action,
  children,
  loading = false,
  className,
}: IntegrationCardProps) {
  if (loading) {
    return (
      <article
        className={cn(
          "flex flex-col rounded-xl border border-border-default bg-surface-card p-5",
          className,
        )}
        aria-busy="true"
        aria-label={`Loading ${title}`}
      >
        <div className="flex items-center gap-3">
          <Skeleton className="size-10 shrink-0 rounded-lg" />
          <div className="min-w-0 flex-1 space-y-1.5">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-3.5 w-40" />
          </div>
        </div>
        <div className="mt-4 flex items-center justify-end">
          <Skeleton className="h-9 w-24 rounded-lg" />
        </div>
      </article>
    );
  }

  return (
    <article
      className={cn(
        "flex flex-col rounded-xl border border-border-default bg-surface-card p-5",
        className,
      )}
    >
      <div className="flex items-center gap-3">
        <Image
          src={icon}
          alt=""
          aria-hidden="true"
          width={40}
          height={40}
          className="size-10 shrink-0 object-contain"
        />
        <div className="min-w-0">
          <h3 className="font-semibold text-text-primary">{title}</h3>
          {description && (
            <p className="mt-0.5 text-sm text-text-muted">{description}</p>
          )}
        </div>
      </div>

      {action && (
        <div className="mt-4 flex items-center justify-end gap-3">{action}</div>
      )}
      {children}
    </article>
  );
}
