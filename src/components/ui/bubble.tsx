import type { ReactNode } from "react";
import { cn } from "cn";

export function Bubble({
  variant = "default",
  className,
  children,
}: {
  variant?: "default" | "muted";
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl px-4 py-2.5 text-sm leading-5",
        variant === "muted"
          ? "bg-surface-muted text-text-primary"
          : "bg-primary text-primary-foreground",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function BubbleContent({ children }: { children?: ReactNode }) {
  return <div>{children}</div>;
}

export function BubbleGroup({ children }: { children?: ReactNode }) {
  return <div className="flex flex-col gap-1">{children}</div>;
}

export function BubbleReactions({
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className="mt-1 flex justify-end text-xs"
      {...props}
    >
      {children}
    </div>
  );
}
