import type { ReactNode } from "react";

type JobStatCardProps = {
  label: string;
  value: ReactNode;
} & (
  | { icon: ReactNode; image?: never }
  | { image: ReactNode; icon?: never }
);

export default function JobStatCard(props: JobStatCardProps) {
  const visual = "icon" in props ? props.icon : props.image;

  return (
    <div className="rounded-lg border border-border bg-white p-5 shadow-gray">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm text-paragraph">{props.label}</p>
          <p className="mt-1 text-3xl font-bold text-foreground">
            {props.value}
          </p>
        </div>
        <div className="shrink-0">{visual}</div>
      </div>
    </div>
  );
}
