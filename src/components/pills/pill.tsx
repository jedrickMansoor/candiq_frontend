import type { ReactNode } from "react";
import { Circle } from "lucide-react";

export type PillTheme =
  | "green"
  | "purple"
  | "blue"
  | "orange"
  | "red"
  | "yellow"
  | "teal"
  | "pink"
  | "indigo"
  | "cyan"
  | "gray";

export type PillType = "doted" | "icon" | "onlytext";

export interface PillProps {
  text: string;
  type: PillType;
  theme: PillTheme;
  icon?: ReactNode;
}

const pillContentColor = "var(--text-primary)";

export default function Pill({ text, type, theme, icon }: PillProps) {
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium leading-none whitespace-nowrap"
      style={{
        backgroundColor: `var(--pill-${theme}-light)`,
        color: pillContentColor,
        borderColor: `var(--pill-${theme}-light)`,
      }}
    >
      {type === "doted" && (
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 shrink-0 rounded-full"
          style={{ backgroundColor: pillContentColor, opacity: 0.8 }}
        />
      )}

      {type === "icon" && (
        icon ?? (
          <Circle
            aria-hidden="true"
            size={12}
            strokeWidth={2.5}
            className="shrink-0"
          />
        )
      )}

      <span className="uppercase">{text}</span>
    </span>
  );
}
