interface DonutIndicatorProps {
  value: number | null;
  strokeWidth: number;
  size: number;
  ariaLabel?: string;
}

const themeColors = {
  gray: { normal: 'var(--pill-gray-normal)', lighter: 'var(--pill-gray-lighter)' },
  green: { normal: 'var(--pill-green-normal)', lighter: 'var(--pill-green-lighter)' },
  blue: { normal: 'var(--pill-blue-normal)', lighter: 'var(--pill-blue-lighter)' },
  yellow: { normal: 'var(--pill-yellow-normal)', lighter: 'var(--pill-yellow-lighter)' },
  orange: { normal: 'var(--pill-orange-normal)', lighter: 'var(--pill-orange-lighter)' },
  red: { normal: 'var(--pill-red-normal)', lighter: 'var(--pill-red-lighter)' },
};

export function DonutIndicator({
  value,
  strokeWidth,
  size,
  ariaLabel,
}: DonutIndicatorProps) {
  const normalizedValue = value != null && Number.isFinite(value)
    ? Math.min(100, Math.max(0, value))
    : 0;
  const theme = value == null
    ? 'gray'
    : normalizedValue > 80
      ? 'green'
      : normalizedValue > 70
        ? 'blue'
        : normalizedValue > 50
          ? 'yellow'
          : normalizedValue > 35
            ? 'orange'
            : 'red';
  const colors = themeColors[theme];
  const innerInset = Math.min(Math.max(0, strokeWidth), size / 2);

  return (
    <span
      role="meter"
      aria-label={ariaLabel ?? `${normalizedValue} out of 100`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={normalizedValue}
      className="relative inline-block shrink-0 rounded-full"
      style={{
        width: size,
        height: size,
        background: `conic-gradient(${colors.normal} 0 ${normalizedValue}%, ${colors.lighter} ${normalizedValue}% 100%)`,
      }}
    >
      <span
        aria-hidden="true"
        className="absolute rounded-full bg-surface-card"
        style={{ inset: innerInset }}
      />
    </span>
  );
}
