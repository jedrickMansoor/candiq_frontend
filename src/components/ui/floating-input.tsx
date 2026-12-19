"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

type FloatingInputAccent = "primary" | "ternary";

interface FloatingInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  type?: "text" | "email" | "password" | "number";
  accent?: FloatingInputAccent;
}

const accentStyles: Record<
  FloatingInputAccent,
  { border: string; label: string }
> = {
  primary: { border: "focus:border-primary", label: "text-primary" },
  ternary: { border: "focus:border-ternary", label: "text-ternary" },
};

export function FloatingInput({
  label,
  type = "text",
  accent = "primary",
  className,
  id,
  value,
  defaultValue,
  onChange,
  onFocus,
  onBlur,
  ...props
}: FloatingInputProps) {
  const [focused, setFocused] = useState(false);
  const [hasValue, setHasValue] = useState(() =>
    Boolean(value ?? defaultValue),
  );
  const [visible, setVisible] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const isPassword = type === "password";
  const floated = focused || hasValue || Boolean(value);
  const accentStyle = accentStyles[accent];

  const syncFromDom = useCallback(() => {
    const element = inputRef.current;
    if (!element) return;

    setHasValue(element.value.length > 0);
    if (value !== undefined && element.value !== String(value)) {
      onChange?.({
        target: element,
      } as React.ChangeEvent<HTMLInputElement>);
    }
  }, [value, onChange]);

  useEffect(() => {
    const element = inputRef.current;
    if (!element) return;

    syncFromDom();
    element.addEventListener("input", syncFromDom);
    element.addEventListener("change", syncFromDom);
    return () => {
      element.removeEventListener("input", syncFromDom);
      element.removeEventListener("change", syncFromDom);
    };
  }, [syncFromDom]);

  return (
    <div
      className="relative"
      style={
        {
          "--fi-accent":
            accent === "ternary" ? "var(--ternary)" : "var(--primary)",
        } as React.CSSProperties
      }
    >
      <input
        ref={inputRef}
        id={id}
        type={isPassword ? (visible ? "text" : "password") : type}
        defaultValue={value ?? defaultValue}
        placeholder={label}
        onChange={(event) => {
          setHasValue(event.target.value.length > 0);
          onChange?.(event);
        }}
        onFocus={(event) => {
          setFocused(true);
          syncFromDom();
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setFocused(false);
          onBlur?.(event);
        }}
        className={cn(
          "floating-input w-full border-0 border-b border-border bg-transparent px-1 py-3 text-foreground placeholder:text-paragraph/60 focus:placeholder:text-transparent focus:outline-none focus:ring-0",
          isPassword && "pr-10",
          accentStyle.border,
          className,
        )}
        {...props}
      />
      <label
        htmlFor={id}
        className={cn(
          "floating-input-label pointer-events-none absolute left-1 top-1/2 -translate-y-1/2 text-paragraph opacity-0 transition-all duration-200",
          floated && cn("-top-2 translate-y-0 text-xs opacity-100", accentStyle.label),
        )}
      >
        {label}
      </label>
      {isPassword && (
        <button
          type="button"
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          onClick={() => setVisible((current) => !current)}
          className="absolute right-0 top-1/2 -translate-y-1/2 text-paragraph hover:text-foreground"
        >
          {visible ? (
            <EyeOff aria-hidden="true" size={18} />
          ) : (
            <Eye aria-hidden="true" size={18} />
          )}
        </button>
      )}
    </div>
  );
}
