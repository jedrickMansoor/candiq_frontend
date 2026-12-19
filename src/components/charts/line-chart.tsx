"use client";

import type { ReactNode } from "react";

export interface ChartConfig {
  [dataKey: string]: {
    label: string;
    color: string;
  };
}

interface LineChartSeries {
  dataKey: string;
  showDots?: boolean;
}

interface ReusableLineChartProps {
  title: string;
  description?: string;
  headerAction?: ReactNode;
  data: Record<string, string | number>[];
  xAxisKey: string;
  series: LineChartSeries[];
  config: ChartConfig;
  footerText?: string;
  footerDescription?: string;
}

const chartWidth = 640;
const chartHeight = 250;
const margins = { left: 38, right: 18, top: 18, bottom: 40 };

export function ReusableLineChart({
  title,
  description,
  headerAction,
  data,
  xAxisKey,
  series,
  config,
  footerText,
  footerDescription,
}: ReusableLineChartProps) {
  const plotWidth = chartWidth - margins.left - margins.right;
  const plotHeight = chartHeight - margins.top - margins.bottom;
  const values = data.flatMap((row) =>
    series.map((item) => Number(row[item.dataKey]) || 0),
  );
  const maximum = Math.max(1, ...values);
  const pointsBySeries = series.map((item) => ({
    ...item,
    label: config[item.dataKey]?.label ?? item.dataKey,
    color: config[item.dataKey]?.color ?? "var(--primary)",
    points: data.map((row, index) => {
      const value = Number(row[item.dataKey]) || 0;
      return {
        label: String(row[xAxisKey] ?? ""),
        value,
        x:
          margins.left +
          (plotWidth * index) / Math.max(data.length - 1, 1),
        y: margins.top + plotHeight - (Math.max(0, value) / maximum) * plotHeight,
      };
    }),
  }));

  return (
    <section className="h-full min-w-0 rounded-xl bg-surface-card p-5">
      <header className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-text-primary">{title}</h2>
          {description && <p className="mt-1 text-sm text-text-muted">{description}</p>}
        </div>
        {headerAction}
      </header>

      {data.length === 0 ? (
        <p className="py-16 text-center text-sm text-text-muted">
          No chart data for this period.
        </p>
      ) : (
        <div className="w-full overflow-hidden">
          <svg
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            role="img"
            aria-label={title}
            className="h-auto w-full"
          >
            <title>{title}</title>
            {Array.from({ length: 5 }, (_, index) => {
              const value = maximum - (maximum * index) / 4;
              const y = margins.top + (plotHeight * index) / 4;
              return (
                <g key={`grid-${index}`}>
                  <line
                    x1={margins.left}
                    x2={chartWidth - margins.right}
                    y1={y}
                    y2={y}
                    stroke="var(--border-default)"
                    strokeDasharray="3 5"
                  />
                  <text
                    x={margins.left - 10}
                    y={y + 4}
                    textAnchor="end"
                    fontSize="10"
                    fill="var(--text-muted)"
                  >
                    {Number.isInteger(value) ? value : value.toFixed(1)}
                  </text>
                </g>
              );
            })}
            {data.map((row, index) => {
              const x = margins.left + (plotWidth * index) / Math.max(data.length - 1, 1);
              const label = String(row[xAxisKey] ?? "");
              return (
                <text
                  key={`${label}-${index}`}
                  x={x}
                  y={chartHeight - 12}
                  textAnchor={index === 0 ? "start" : index === data.length - 1 ? "end" : "middle"}
                  fontSize="9"
                  fill="var(--text-muted)"
                >
                  {label.slice(0, 3)}
                </text>
              );
            })}
            {pointsBySeries.map((item) => (
              <g key={item.dataKey}>
                <polyline
                  points={item.points.map(({ x, y }) => `${x},${y}`).join(" ")}
                  fill="none"
                  stroke={item.color}
                  strokeWidth="3"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                {item.showDots !== false &&
                  item.points.map(({ label, value, x, y }, index) => (
                    <circle
                      key={`${label}-${index}`}
                      cx={x}
                      cy={y}
                      r="4"
                      fill="var(--surface-card)"
                      stroke={item.color}
                      strokeWidth="2"
                    >
                      <title>{`${label}: ${item.label} ${value}`}</title>
                    </circle>
                  ))}
              </g>
            ))}
          </svg>
        </div>
      )}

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
