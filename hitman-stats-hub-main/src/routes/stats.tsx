import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";
import {
  STATS,
  ODI_RUNS_BY_YEAR,
  CENTURIES_BY_YEAR,
  FORMAT_RUNS,
  FORMAT_RADAR,
  INTERNATIONAL_TOTALS,
  type Format,
  DATA_AS_OF,
} from "@/data/rohit";
import {
  ClientOnlyChart,
  DataSnapshotNotice,
  PageShell,
  SectionHeader,
  StatCard,
} from "@/components/ui-bits";

export const Route = createFileRoute("/stats")({
  head: () => ({
    meta: [
      { title: "Career Statistics — The Hitman" },
      {
        name: "description",
        content:
          "Format-by-format batting statistics, yearly ODI run aggregates, and career comparisons for Rohit Sharma.",
      },
    ],
  }),
  component: StatsPage,
});

const FORMATS: Format[] = ["ODI", "Test", "T20I", "IPL"];
const COLORS = ["#2563eb", "#d4af37", "#10b981", "#c81e32"];

const tooltipStyle: React.CSSProperties = {
  backgroundColor: "var(--popover)",
  border: "1px solid var(--border)",
  borderRadius: 10,
  color: "var(--popover-foreground)",
  fontSize: "12px",
};

function StatsPage() {
  const [fmt, setFmt] = useState<Format>("ODI");
  const s = STATS[fmt];

  return (
    <PageShell>
      <SectionHeader
        eyebrow="Career Statistics"
        title="Format & Yearly Analytics"
        description={`Verified batting figures across international formats and the IPL. Snapshot as of ${DATA_AS_OF}.`}
        action={<DataSnapshotNotice />}
      />

      {/* Format Toggle */}
      <div
        className="flex flex-wrap items-center gap-2 mb-6"
        role="group"
        aria-label="Select cricket format"
      >
        {FORMATS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFmt(f)}
            aria-pressed={fmt === f}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
              fmt === f
                ? "bg-primary text-primary-foreground shadow-sm"
                : "editorial-card text-muted-foreground hover:text-foreground hover:bg-secondary"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Format KPI Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-10">
        <StatCard label={`${fmt} Matches`} value={s.matches} />
        <StatCard label="Career Runs" value={s.runs.toLocaleString()} accent />
        <StatCard label="Centuries (100s)" value={s.centuries} />
        <StatCard label="Half-centuries (50s)" value={s.fifties} />
        <StatCard label="Highest Score" value={s.highest} />
        <StatCard label="Batting Average" value={s.average.toFixed(1)} />
        <StatCard label="Strike Rate" value={s.strikeRate.toFixed(1)} />
        <StatCard label="Career Sixes" value={s.sixes} />
      </div>

      {/* Format Comparison Table */}
      <section className="editorial-card rounded-xl p-5 sm:p-6 mb-10">
        <div className="mb-4">
          <h2 className="font-display text-lg font-bold text-foreground">
            Format-Wise Career Summary Table
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Side-by-side statistical comparison across all major formats (snapshot: {DATA_AS_OF}).
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="border-b border-border text-[11px] uppercase tracking-wider text-muted-foreground">
                <th className="py-2.5 pr-4 font-semibold">Format</th>
                <th className="py-2.5 px-3 font-semibold text-right">Mat</th>
                <th className="py-2.5 px-3 font-semibold text-right">Runs</th>
                <th className="py-2.5 px-3 font-semibold text-right">HS</th>
                <th className="py-2.5 px-3 font-semibold text-right">Avg</th>
                <th className="py-2.5 px-3 font-semibold text-right">SR</th>
                <th className="py-2.5 px-3 font-semibold text-right">100s</th>
                <th className="py-2.5 px-3 font-semibold text-right">50s</th>
                <th className="py-2.5 pl-3 font-semibold text-right">6s</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70 tabular-nums">
              {FORMATS.map((formatKey) => {
                const row = STATS[formatKey];
                const isSelected = formatKey === fmt;
                return (
                  <tr
                    key={formatKey}
                    onClick={() => setFmt(formatKey)}
                    className={`cursor-pointer transition-colors hover:bg-secondary/50 ${
                      isSelected ? "bg-primary/10 font-medium" : ""
                    }`}
                  >
                    <td className="py-3 pr-4 font-semibold text-foreground">{formatKey}</td>
                    <td className="py-3 px-3 text-right">{row.matches}</td>
                    <td className="py-3 px-3 text-right font-semibold text-gold-accent">
                      {row.runs.toLocaleString()}
                    </td>
                    <td className="py-3 px-3 text-right">{row.highest}</td>
                    <td className="py-3 px-3 text-right">{row.average.toFixed(1)}</td>
                    <td className="py-3 px-3 text-right">{row.strikeRate.toFixed(1)}</td>
                    <td className="py-3 px-3 text-right">{row.centuries}</td>
                    <td className="py-3 px-3 text-right">{row.fifties}</td>
                    <td className="py-3 pl-3 text-right">{row.sixes}</td>
                  </tr>
                );
              })}
              <tr className="bg-secondary/40 font-semibold border-t-2 border-border">
                <td className="py-3 pr-4 text-foreground">All Int&apos;l</td>
                <td className="py-3 px-3 text-right">{INTERNATIONAL_TOTALS.matches}</td>
                <td className="py-3 px-3 text-right text-gold-accent">
                  {INTERNATIONAL_TOTALS.runs.toLocaleString()}
                </td>
                <td className="py-3 px-3 text-right">264</td>
                <td className="py-3 px-3 text-right">—</td>
                <td className="py-3 px-3 text-right">—</td>
                <td className="py-3 px-3 text-right">{INTERNATIONAL_TOTALS.centuries}</td>
                <td className="py-3 px-3 text-right">{INTERNATIONAL_TOTALS.fifties}</td>
                <td className="py-3 pl-3 text-right">{INTERNATIONAL_TOTALS.sixes}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <ChartCard title="ODI Runs by Year" subtitle="Calendar year run aggregates (2013–2024)">
          <ClientOnlyChart height={300}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ODI_RUNS_BY_YEAR} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="year" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="runs" name="Runs" fill="var(--india-blue)" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ClientOnlyChart>
        </ChartCard>

        <ChartCard title="ODI Centuries by Year" subtitle="Hundreds scored each calendar year">
          <ClientOnlyChart height={300}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={CENTURIES_BY_YEAR}
                margin={{ top: 8, right: 12, left: -16, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="year" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} allowDecimals={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Line
                  type="monotone"
                  dataKey="hundreds"
                  name="Centuries"
                  stroke="var(--gold)"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: "var(--gold)" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ClientOnlyChart>
        </ChartCard>

        <ChartCard
          title="Format-Wise Runs"
          subtitle="Total career runs across ODI, Test, T20I & IPL"
        >
          <ClientOnlyChart height={300}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={FORMAT_RUNS}
                layout="vertical"
                margin={{ top: 8, right: 16, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
                <XAxis type="number" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis
                  type="category"
                  dataKey="format"
                  stroke="var(--muted-foreground)"
                  fontSize={12}
                  width={48}
                />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="runs" name="Runs" radius={[0, 5, 5, 0]}>
                  {FORMAT_RUNS.map((item, i) => (
                    <Cell key={item.format} fill={COLORS[i]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ClientOnlyChart>
        </ChartCard>

        <ChartCard title="Runs Distribution" subtitle="Proportional share across formats">
          <ClientOnlyChart height={300}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={FORMAT_RUNS}
                  dataKey="runs"
                  nameKey="format"
                  cx="50%"
                  cy="48%"
                  innerRadius={58}
                  outerRadius={96}
                  paddingAngle={3}
                >
                  {FORMAT_RUNS.map((item, i) => (
                    <Cell key={item.format} fill={COLORS[i]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </ClientOnlyChart>
        </ChartCard>

        <ChartCard
          title="Multi-Format Batting Profile"
          subtitle="Scaled comparison across Average, Strike Rate, 100s (×5), 50s (×2), and Sixes/10 matches"
          className="lg:col-span-2"
        >
          <ClientOnlyChart height={320}>
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={FORMAT_RADAR} cx="50%" cy="50%" outerRadius="72%">
                <PolarGrid stroke="var(--border)" />
                <PolarAngleAxis dataKey="metric" stroke="var(--muted-foreground)" fontSize={12} />
                <PolarRadiusAxis stroke="var(--muted-foreground)" fontSize={10} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend />
                <Radar
                  name="ODI"
                  dataKey="ODI"
                  stroke="#2563eb"
                  fill="#2563eb"
                  fillOpacity={0.22}
                />
                <Radar
                  name="Test"
                  dataKey="Test"
                  stroke="#d4af37"
                  fill="#d4af37"
                  fillOpacity={0.2}
                />
                <Radar
                  name="T20I"
                  dataKey="T20I"
                  stroke="#10b981"
                  fill="#10b981"
                  fillOpacity={0.18}
                />
              </RadarChart>
            </ResponsiveContainer>
          </ClientOnlyChart>
        </ChartCard>
      </div>
    </PageShell>
  );
}

function ChartCard({
  title,
  subtitle,
  children,
  className = "",
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`editorial-card min-w-0 overflow-hidden rounded-xl p-5 sm:p-6 ${className}`}>
      <div className="mb-4">
        <h2 className="font-display font-bold text-base text-foreground">{title}</h2>
        {subtitle && <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}
