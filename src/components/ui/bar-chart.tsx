"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  type ChartConfig,
} from "@/components/ui/chart";

export type { ChartConfig };

export interface BarChartSeries {
  dataKey: string;
  label?: string;
}

export interface ReusableBarChartProps {
  title: string;
  description?: string;
  headerAction?: React.ReactNode;
  data: Record<string, string | number>[];
  xAxisKey: string;
  series: BarChartSeries[];
  config: ChartConfig;
  footerText?: string;
  footerDescription?: string;
}

function formatTickLabel(value: string): string {
  const firstPart = String(value).trim().split(/\s+/)[0] ?? "";
  return firstPart.length === 1 ? firstPart.padStart(2, "0") : firstPart;
}

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ dataKey?: string; value?: number; color?: string; name?: string }>;
  label?: string;
}) {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  const item = payload[0];
  const numericValue = Number(item.value ?? 0);

  return (
    <div className="pointer-events-none">
      <div
        className="rounded-lg bg-surface-card border border-border-default shadow-lg px-3 py-2 text-text-primary"
        style={{ minWidth: "120px" }}
      >
        <p className="text-xs font-medium text-text-muted mb-1">{label}</p>
        <p className="text-sm font-semibold">
          {numericValue.toLocaleString()} {item.name}
        </p>
      </div>
    </div>
  );
}

export function ReusableBarChart({
  title,
  description,
  headerAction,
  data,
  xAxisKey,
  series,
  config,
  footerText,
  footerDescription,
}: ReusableBarChartProps) {
  const primaryColor = config[series[0]?.dataKey]?.color ?? "var(--primary)";
  
  return (
    <Card className="h-full min-w-0 rounded-2xl border-0 bg-surface-card shadow-none">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle className="text-lg font-semibold text-text-primary">{title}</CardTitle>
            {description && (
              <CardDescription className="mt-1 text-sm text-text-muted">{description}</CardDescription>
            )}
          </div>
          {headerAction}
        </div>
      </CardHeader>
      <CardContent className="pb-4">
        <ChartContainer config={config} className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart accessibilityLayer data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid vertical={false} strokeDasharray="3 5" stroke="var(--border-default)" />
              <XAxis
                dataKey={xAxisKey}
                interval={0}
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                tickFormatter={formatTickLabel}
                tick={{ fontSize: 10, fill: "var(--text-muted)" }}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tick={{ fontSize: 10, fill: "var(--text-muted)" }}
                tickFormatter={(value) => (Number.isInteger(value) ? value : value.toFixed(1))}
              />
              <Tooltip
                cursor={{ strokeDasharray: "3 3", stroke: "var(--border-default)" }}
                content={<CustomTooltip />}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                formatter={(value: any) => [value?.toLocaleString() ?? "", series[0]?.label ?? "Value"]}
              />
              {series.map((item) => (
                <Bar
                  key={item.dataKey}
                  dataKey={item.dataKey}
                  name={config[item.dataKey]?.label ?? item.label ?? item.dataKey}
                  fill={primaryColor}
                  radius={[8, 8, 0, 0]}
                >
                  {data.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={primaryColor} />
                  ))}
                </Bar>
              ))}
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
      {(footerText || footerDescription) && (
        <CardFooter className="flex-col items-start gap-2 text-sm p-5 pt-0">
          {footerText && <div className="font-medium leading-none">{footerText}</div>}
          {footerDescription && (
            <div className="leading-none text-text-muted">{footerDescription}</div>
          )}
        </CardFooter>
      )}
    </Card>
  );
}