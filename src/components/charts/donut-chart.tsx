"use client";

import type { ReactNode } from "react";
import type { ChartConfig } from "@/components/charts/line-chart";

interface DonutChartProps {
  title: string;
  description?: string;
  data: Record<string, string | number>[];
  dataKey: string;
  nameKey: string;
  config: ChartConfig;
  centerLabel?: string;
  centerValue?: number;
  footerText?: string;
  footerDescription?: string;
  headerAction?: ReactNode;
}

const size = 240;
const center = size / 2;
const radius = 84;
const strokeWidth = 36;
const circumference = 2 * Math.PI * radius;

export function ReusableDonutChart({
  title,
  description,
  data,
  dataKey,
  nameKey,
  config,
  centerLabel = "Total",
  centerValue,
  footerText,
  footerDescription,
  headerAction,
}: DonutChartProps) {
  const total = data.reduce((sum, row) => sum + (Number(row[dataKey]) || 0), 0);
  const displayedTotal = centerValue ?? total;
  const segments = data.reduce<
    Array<{
      name: string;
      value: number;
      percentage: number;
      color: string;
      length: number;
      offset: number;
      labelX: number;
      labelY: number;
      key: string;
    }>
  >((acc, row, index) => {
    const name = String(row[nameKey] ?? "");
    const value = Math.max(0, Number(row[dataKey]) || 0);
    const percentage = total > 0 ? (value / total) * 100 : 0;
    const length = total > 0 ? (value / total) * circumference : 0;
    const prev = acc[acc.length - 1];
    const offset = prev ? prev.offset + prev.length : 0;
    const midpointAngle =
      -Math.PI / 2 + ((offset + length / 2) / circumference) * 2 * Math.PI;
    const labelX = center + radius * Math.cos(midpointAngle);
    const labelY = center + radius * Math.sin(midpointAngle);

    return [
      ...acc,
      {
        name,
        value,
        percentage,
        color:
          typeof row.fill === "string"
            ? row.fill
            : config[name]?.color ?? "var(--primary)",
        length,
        offset,
        labelX,
        labelY,
        key: `${name}-${index}`,
      },
    ];
  }, []);

  const renderLegend = (items: typeof segments) => (
    <ul className="grid w-full grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
      {items.map((segment) => (
        <li
          key={segment.key}
          className="flex min-w-0 items-center gap-2 text-xs"
        >
          <span
            aria-hidden="true"
            className="size-2 shrink-0 rounded-full"
            style={{ backgroundColor: segment.color }}
          />
          <span className="min-w-0 truncate text-text-secondary">
            {config[segment.name]?.label ?? segment.name}
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <section className="h-full min-w-0 rounded-2xl bg-surface-card p-5">
      <header className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-text-primary">{title}</h2>
          {description && <p className="mt-1 text-sm text-text-muted">{description}</p>}
        </div>
        {headerAction}
      </header>

      <div className="grid items-center gap-4 sm:grid-cols-[minmax(140px,0.9fr)_minmax(0,1.1fr)]">
        <div className="relative mx-auto aspect-square w-full max-w-60">
          <svg
            viewBox={`0 0 ${size} ${size}`}
            role="img"
            aria-label={title}
            className="h-full w-full"
          >
            <title>{title}</title>
            <circle
              cx={center}
              cy={center}
              r={radius}
              fill="none"
              stroke="var(--surface-muted)"
              strokeWidth={strokeWidth}
            />
            {segments.filter((segment) => segment.value > 0).map((segment) => (
              <circle
                key={segment.key}
                cx={center}
                cy={center}
                r={radius}
                fill="none"
                stroke={segment.color}
                strokeWidth={strokeWidth}
                strokeDasharray={`${segment.length} ${circumference - segment.length}`}
                strokeDashoffset={-segment.offset}
                transform={`rotate(-90 ${center} ${center})`}
              >
                <title>{`${config[segment.name]?.label ?? segment.name}: ${segment.value} (${Number.isInteger(segment.percentage) ? segment.percentage : segment.percentage.toFixed(1)}%)`}</title>
              </circle>
            ))}
            {segments
              .filter((segment) => segment.value > 0 && segment.percentage >= 3)
              .map((segment) => {
                const formattedPercentage = Number.isInteger(segment.percentage)
                  ? segment.percentage
                  : segment.percentage.toFixed(1);

                return (
                  <text
                    key={`${segment.key}-label`}
                    x={segment.labelX}
                    y={segment.labelY}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="#111827"
                    fontSize="10"
                    fontWeight="600"
                    className="pointer-events-none select-none"
                  >
                    {`${formattedPercentage}%`}
                  </text>
                );
              })}
            <text
              x={center}
              y={center - 4}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-text-primary text-3xl font-bold"
            >
              {displayedTotal.toLocaleString()}
            </text>
            <text
              x={center}
              y={center + 24}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-text-muted text-xs"
            >
              {centerLabel}
            </text>
          </svg>
        </div>

        {renderLegend(segments)}
      </div>

      {(footerText || footerDescription) && (
        <footer className="mt-4 flex flex-col items-start gap-2 text-sm">
          {footerText && <div className="font-medium leading-none">{footerText}</div>}
          {footerDescription && (
            <div className="leading-none text-text-muted">{footerDescription}</div>
          )}
        </footer>
      )}
    </section>
  );
}
