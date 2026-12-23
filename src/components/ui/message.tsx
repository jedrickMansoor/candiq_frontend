import type { ReactNode } from "react";
import { cn } from "cn";

export function Message({
  align = "start",
  className,
  children,
}: {
  align?: "start" | "end";
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex items-end gap-2",
        align === "end" && "flex-row-reverse",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function MessageAvatar({ children }: { children?: ReactNode }) {
  return <div className="shrink-0">{children}</div>;
}

export function MessageContent({
  className,
  children,
}: {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cn("max-w-[75%]", className)}>
      {children}
    </div>
  );
}

export function MessageFooter({ children }: { children?: ReactNode }) {
  return (
    <p className="mt-1 text-right text-xs text-text-muted">{children}</p>
  );
}
