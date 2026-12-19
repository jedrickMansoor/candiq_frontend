"use client";

import * as React from "react";
import { format, parseISO } from "date-fns";
import { ChevronDownIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export interface DatePickerProps {
  id?: string;
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  required?: boolean;
  captionLayout?: "label" | "dropdown" | "dropdown-months" | "dropdown-years";
}

export function DatePicker({
  id,
  value,
  onChange,
  placeholder = "Pick a date",
  className,
  disabled,
  required,
  captionLayout,
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false);
  const date = value ? parseISO(value) : undefined;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        id={id}
        disabled={disabled}
        aria-required={required}
        render={
          <Button
            variant="outline"
            data-empty={!date}
            className={`w-full justify-between text-left font-normal data-[empty=true]:text-muted-foreground ${className ?? ""}`}
          >
            {date ? format(date, "PPP") : <span>{placeholder}</span>}
            <ChevronDownIcon aria-hidden="true" data-icon="inline-end" />
          </Button>
        }
      />
      <PopoverContent className="w-auto p-2" align="start">
        <Calendar
          mode="single"
          selected={date}
          onSelect={(selectedDate) => {
            onChange(selectedDate ? format(selectedDate, "yyyy-MM-dd") : "");
            setOpen(false);
          }}
          defaultMonth={date}
          captionLayout={captionLayout}
        />
      </PopoverContent>
    </Popover>
  );
}
