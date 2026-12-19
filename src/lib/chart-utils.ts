export function transformChartData(
  data: Record<string, number>,
  labelKey: string,
) {
  return Object.entries(data).map(([label, value]) => ({
    [labelKey]: label,
    value,
  }));
}
