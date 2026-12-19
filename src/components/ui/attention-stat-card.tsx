import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface AttentionStatCardProps {
  value?: number;
  label: string;
  subtitle?: string;
  subtitleHref?: string;
  icon?: ReactNode;
  image?: string;
  className?: string;
}

export function AttentionStatCard({
  value,
  label,
  subtitle,
  subtitleHref,
  icon,
  image,
  className,
}: AttentionStatCardProps) {
  return (
    <article
      className={cn(
        "flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl bg-surface-card p-5",
        className,
      )}
    >
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-secondary text-white">
        {icon}
      </div>

      {image && (
        <div className="flex flex-1 items-center justify-center py-4">
          <Image
            src={image.replace(/^public\//, "/")}
            alt=""
            width={160}
            height={160}
            className="h-32 w-auto object-contain"
          />
        </div>
      )}

      <div>
        <div className="flex items-end gap-3">
          <p className="text-5xl font-bold leading-none tracking-tight text-text-primary sm:text-6xl">
            {(value ?? 0).toLocaleString()}
          </p>
          <p className="pb-1.5 text-base font-medium text-text-secondary">{label}</p>
        </div>
        {subtitle &&
          (subtitleHref ? (
            <Link
              href={subtitleHref}
              className="mt-1 inline-block text-xs text-primary hover:underline"
            >
              {subtitle}
            </Link>
          ) : (
            <p className="mt-1 text-xs text-text-muted">{subtitle}</p>
          ))}
      </div>
    </article>
  );
}
