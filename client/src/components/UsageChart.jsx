import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const tick = { fill: "var(--muted)", fontSize: 11, fontFamily: "var(--font-mono)" };

// Presentational bar chart shared by Dashboard and Usage.
export default function UsageChart({ data, xKey, yKey, horizontal = false, formatX }) {
  const valueAxis = { allowDecimals: false, axisLine: false, tickLine: false, tick };
  const categoryAxis = { dataKey: xKey, axisLine: { stroke: "var(--rule)" }, tickLine: false, tick, tickFormatter: formatX };
  return (
    <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 320, height: 280 }}>
      <BarChart data={data} layout={horizontal ? "vertical" : "horizontal"} margin={{ top: 8, right: 16, bottom: 0, left: 0 }}>
        <CartesianGrid vertical={horizontal} horizontal={!horizontal} stroke="var(--line)" />
        {horizontal
          ? <XAxis type="number" {...valueAxis} />
          : <XAxis {...categoryAxis} tickMargin={8} minTickGap={12} />}
        {horizontal
          ? <YAxis type="category" width={118} interval={0} {...categoryAxis} />
          : <YAxis width={36} {...valueAxis} />}
        <Tooltip
          cursor={{ fill: "var(--chart-cursor)" }}
          labelFormatter={formatX}
          contentStyle={{ borderRadius: "var(--radius-sm)", border: "var(--border-strong) solid var(--rule)", background: "var(--surface)", color: "var(--ink)", boxShadow: "var(--shadow-md)", fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)" }}
          itemStyle={{ color: "var(--ink)" }}
        />
        <Bar isAnimationActive={false} dataKey={yKey} fill="var(--chart-bar)" maxBarSize={horizontal ? 32 : 44} />
      </BarChart>
    </ResponsiveContainer>
  );
}
