import type { ReactNode } from "react";
import { cn } from "cn";

export function Avatar({
  className,
  children,
}: {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function AvatarImage({
  src,
  alt,
  className,
}: {
  src?: string;
  alt?: string;
  className?: string;
}) {
  return src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt ?? ""} className={cn("size-full object-cover", className)} />
  ) : null;
}

export function AvatarFallback({
  children,
  className,
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("text-xs font-medium text-text-primary", className)}>
      {children}
    </span>
  );
}
