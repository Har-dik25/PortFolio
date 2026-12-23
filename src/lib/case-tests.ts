export function solarDay(data: number[], day: number, lookback: number) {
  const points = Array.from({ length: 24 }, (_, hour) => {
    const index = day * 24 + hour;
    const actual = data[index];
    const predicted =
      Array.from({ length: Math.min(day, lookback) }, (_, j) => data[index - 24 * (j + 1)]).reduce(
        (a, b) => a + b,
        0,
      ) / Math.min(day, lookback);
    return { actual, predicted, hour, error: Math.abs(predicted - actual) };
  });
  return {
    points,
    mae: points.reduce((sum, p) => sum + p.error, 0) / 24,
    worst: points.reduce((a, b) => (a.error >= b.error ? a : b)),
  };
}
// Scalar illustration of attention followed by a mean, with identity projections.
export function tokenWeights(values: number[]) {
  const rows = values.map((q) => {
    const e = values.map((k) => Math.exp(q * k));
    return e.map((v) => v / e.reduce((a, b) => a + b, 0));
  });
  return values.map((_, i) => rows.reduce((a, row) => a + row[i], 0) / rows.length);
}
export const queries: [string, number | null][] = [
  ["Article 368", 16],
  ["Maneka Gandhi", 58],
  ["Minerva Mills", 38],
  ["65B", 186],
  ["digital proof", 186],
  ["indirect evidence", 166],
  ["fair procedure", 58],
  ["ninth schedule", 80],
  ["ocean currents", null],
];
