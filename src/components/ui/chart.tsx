"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface ChartConfig {
  [key: string]: {
    label: string;
    color: string;
  };
}

interface ChartContextProps {
  config: ChartConfig;
}

const ChartContext = React.createContext<ChartContextProps | null>(null);

function useChart() {
  const context = React.useContext(ChartContext);
  if (!context) {
    throw new Error("useChart must be used within a ChartContainer");
  }
  return context;
}

interface ChartContainerProps {
  config: ChartConfig;
  children: React.ReactNode;
  className?: string;
}

export function ChartContainer({
  config,
  children,
  className,
}: ChartContainerProps) {
  const configWithVars = React.useMemo(() => {
    const result: ChartConfig = {};
    Object.entries(config).forEach(([key, value]) => {
      const cssVar = `--color-${key}`;
      result[key] = {
        ...value,
        color: value.color.startsWith("var(") ? value.color : cssVar,
      };
    });
    return result;
  }, [config]);

  return (
    <ChartContext.Provider value={{ config: configWithVars }}>
      <div className={cn("w-full h-full", className)}>
        {children}
        <style
          dangerouslySetInnerHTML={{
            __html: Object.entries(configWithVars)
              .map(([, value]) => {
                if (!value.color.startsWith("var(")) {
                  return `${value.color}: ${value.color};`;
                }
                return "";
              })
              .join(""),
          }}
        />
      </div>
    </ChartContext.Provider>
  );
}

interface ChartTooltipProps {
  className?: string;
  content?: React.ReactNode;
  payload?: Array<{ dataKey: string; value: number; payload?: Record<string, unknown> }>;
  children?: React.ReactNode;
}

export function ChartTooltip({
  className,
  content,
  payload,
  children,
}: ChartTooltipProps) {
  const { config } = useChart();

  if (!payload || payload.length === 0) {
    return null;
  }

  return (
    <div
      className={cn(
        "grid gap-1 rounded-lg border border-border-default bg-surface-card p-3 text-text-primary shadow-lg",
        className,
      )}
    >
      {content}
      {children}
      <style
        dangerouslySetInnerHTML={{
          __html: Object.entries(config)
            .map(([, value]) => {
              if (!value.color.startsWith("var(")) {
                return `${value.color}: ${value.color};`;
              }
              return "";
            })
            .join(""),
        }}
      />
    </div>
  );
}

interface ChartTooltipContentProps extends React.HTMLAttributes<HTMLDivElement> {
  hideLabel?: boolean;
  label?: string;
}

export function ChartTooltipContent({
  className,
  hideLabel,
  label,
  ...props
}: ChartTooltipContentProps) {
  const { config } = useChart();
  const payload = React.useContext(ChartTooltipPayloadContext);

  if (!payload || payload.length === 0) {
    return null;
  }

  return (
    <div className={cn("grid gap-1", className)} {...props}>
      {!hideLabel && label && (
        <p className="text-sm font-medium text-text-primary">{label}</p>
      )}
      {payload.map((item, index) => {
        const cfg = config[item.dataKey as keyof ChartConfig];
        return (
          <div
            key={`${item.dataKey}-${index}`}
            className="flex w-full items-center justify-between gap-2"
          >
            <div className="flex items-center gap-2">
              {cfg && !hideLabel && (
                <div
                  className="h-2 w-2 rounded-full"
                  style={{
                    backgroundColor: cfg.color,
                  }}
                />
              )}
              <p className="text-sm font-medium text-text-primary">
                {cfg?.label ?? item.dataKey}
              </p>
            </div>
            <p className="text-sm font-medium text-text-primary">
              {item.value?.toLocaleString?.() ?? item.value}
            </p>
          </div>
        );
      })}
    </div>
  );
}

const ChartTooltipPayloadContext = React.createContext<
  Array<{ dataKey: string; value: number; payload?: Record<string, unknown> }> | null
>(null);

export function ChartTooltipProvider({
  children,
  payload,
}: {
  children: React.ReactNode;
  payload: Array<{ dataKey: string; value: number; payload?: Record<string, unknown> }>;
}) {
  return (
    <ChartTooltipPayloadContext.Provider value={payload}>
      {children}
    </ChartTooltipPayloadContext.Provider>
  );
}