import type { ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { AnalyticsMetric } from "@/types/analytics.types";

interface DashboardStatCardProps {
  label: string;
  metric: AnalyticsMetric;
  icon?: ReactNode;
  dateRangeLabel: string;
  variant?: "default" | "primary";
  className?: string;
}

function TrendBadge({ increase }: { increase: number }) {
  if (increase > 0) {
    return (
      <span
        className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold text-white"
        style={{ backgroundColor: "var(--pill-green-normal)" }}
      >
        <ArrowUpRight size={14} aria-hidden="true" />+{increase}%
      </span>
    );
  }

  if (increase < 0) {
    return (
      <span
        className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold text-white"
        style={{ backgroundColor: "var(--pill-red-normal)" }}
      >
        <ArrowDownRight size={14} aria-hidden="true" />
        {increase}%
      </span>
    );
  }

  return (
    <span
      className="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold text-white"
      style={{ backgroundColor: "var(--pill-gray-normal)" }}
      aria-label="No change, 0 percent"
    >
      0%
    </span>
  );
}

function getTrendText(increase: number): string {
  if (increase > 0) return "increased";
  if (increase < 0) return "decreased";
  return "stayed same as back";
}

export default function DashboardStatCard({
  label,
  metric,
  icon,
  dateRangeLabel,
  variant = "default",
  className,
}: DashboardStatCardProps) {
  const trendText = getTrendText(metric.increase);
  const isPrimary = variant === "primary";

  return (
    <article
      className={cn(
        "flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl p-4 sm:p-5",
        isPrimary ? "bg-primary text-primary-foreground" : "bg-surface-card",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <p
          className={cn(
            "text-sm font-medium",
            isPrimary ? "text-primary-foreground/90" : "text-text-secondary",
          )}
        >
          {label}
        </p>
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface-muted text-text-primary">
          {icon ?? <ArrowUpRight size={18} aria-hidden="true" />}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2.5">
        <p
          className={cn(
            "text-3xl font-bold leading-none tracking-tight sm:text-4xl",
            isPrimary ? "text-primary-foreground" : "text-text-primary",
          )}
        >
          {metric.value.toLocaleString()}
        </p>
        <TrendBadge increase={metric.increase} />
      </div>

      <p
        className={cn(
          "mt-3 text-xs",
          isPrimary ? "text-primary-foreground/85" : "text-text-muted",
        )}
      >
        {dateRangeLabel} {trendText}
      </p>
    </article>
  );
}
