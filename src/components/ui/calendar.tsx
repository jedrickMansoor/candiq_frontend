"use client";

import { DayPicker, type DayPickerProps } from "react-day-picker";

export function Calendar({
  className,
  ...props
}: DayPickerProps & { className?: string }) {
  return (
    <DayPicker
      className={className}
      {...props}
    />
  );
}
