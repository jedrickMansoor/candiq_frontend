import type { ReactNode } from "react";
import { cn } from "cn";

export function Marker({
  role,
  className,
  children,
}: {
  role?: "status";
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div role={role} className={cn("text-center text-xs text-text-muted", className)}>
      {children}
    </div>
  );
}

export function MarkerContent({
  className,
  children,
}: {
  className?: string;
  children?: ReactNode;
}) {
  return <span className={className}>{children}</span>;
}
