"use client";

import { useState } from "react";
import {
  Activity as ActivityIcon,
  CalendarX2,
  CirclePlus,
  ClockAlert,
  Pencil,
  RefreshCw,
  Sparkles,
  Trash2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { formatDateAndTime } from "@/utils/date-utils";
import type { PillTheme } from "@/components/pills/pill";
import type { Activity, ActivityAction } from "@/types/activity.types";

const defaultActivityStyle: { theme: PillTheme; Icon: typeof ActivityIcon } = {
  theme: "teal",
  Icon: ActivityIcon,
};

const activityTypeStyles: Record<
  ActivityAction,
  { theme: PillTheme; Icon: typeof ActivityIcon }
> = {
  created: { theme: "green", Icon: CirclePlus },
  modified: { theme: "blue", Icon: Pencil },
  expired: { theme: "red", Icon: CalendarX2 },
  "near-to-expire": { theme: "yellow", Icon: ClockAlert },
  deleted: { theme: "red", Icon: Trash2 },
  sync: { theme: "cyan", Icon: RefreshCw },
  new: { theme: "purple", Icon: Sparkles },
};

interface ActivityItemProps {
  activity: Activity;
  className?: string;
}

export function ActivityItem({ activity, className }: ActivityItemProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const activityType = activity.source?.action ?? activity.type;
  const style =
    (activityType &&
      activityTypeStyles[activityType as ActivityAction]) ||
    defaultActivityStyle;
  const Icon = style.Icon;
  const isLongMessage = activity.message.length > 50;

  return (
    <li className={cn("flex items-center gap-3 px-2 py-3", className)}>
      <span
        aria-hidden="true"
        className="inline-flex size-10 shrink-0 items-center justify-center rounded-full"
        style={{
          backgroundColor: `var(--pill-${style.theme}-light)`,
          color: `var(--pill-${style.theme}-dark)`,
        }}
      >
        <Icon size={18} />
      </span>
      <div className="flex min-w-0 flex-1 items-center justify-between gap-3">
        <p className="min-w-0 text-xs leading-5 text-text-secondary">
          {isExpanded || !isLongMessage
            ? activity.message
            : activity.message.slice(0, 50)}
          {isLongMessage && (
            <button
              type="button"
              aria-label={isExpanded ? "Show less" : "Show full message"}
              onClick={() => setIsExpanded((current) => !current)}
              className="ml-0.5 font-semibold text-text-primary hover:underline"
            >
              {isExpanded ? " Show less" : "..."}
            </button>
          )}
        </p>
        <time dateTime={activity.createdAt} className="shrink-0 text-[10px] text-text-muted">
          {formatDateAndTime(activity.createdAt)}
        </time>
      </div>
    </li>
  );
}
