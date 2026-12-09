import { createFileRoute } from "@tanstack/react-router";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { Trophy } from "lucide-react";
import { IPL, PHOTOS, STATS, DATA_AS_OF } from "@/data/rohit";
import {
  ClientOnlyChart,
  DataSnapshotNotice,
  PageShell,
  SectionHeader,
  StatCard,
} from "@/components/ui-bits";

export const Route = createFileRoute("/ipl")({
  head: () => ({
    meta: [
      { title: "IPL Career — Mumbai Indians & Deccan Chargers | The Hitman" },
      {
        name: "description",
        content:
          "Rohit Sharma's IPL career analytics: 5 titles as Mumbai Indians captain, season-by-season runs from 2008 to 2024, and memorable innings.",
      },
    ],
  }),
  component: IPLPage,
});

function IPLPage() {
  const total = IPL.seasons.reduce((a, s) => a + s.runs, 0);
  const best = IPL.seasons.reduce((m, s) => (s.runs > m.runs ? s : m), IPL.seasons[0]);
  const titleSet = new Set(IPL.titleYears.map(String));

  return (
    <PageShell>
      {/* Editorial Franchise Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-[#E5B842]/35 editorial-hero mb-8">
        <div className="relative grid md:grid-cols-12 gap-6 p-6 sm:p-8 lg:p-10 text-white items-center">
          <div className="md:col-span-7">
            <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E5B842]">
              Indian Premier League · 2008–2024
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold mt-2">
              Mumbai Indians Legacy
            </h1>
            <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed">
              Five-time IPL champion as captain (2013, 2015, 2017, 2019, 2020) and 2009 winner with
              Deccan Chargers — one of the most decorated leaders in franchise T20 cricket.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {IPL.titleYears.map((y) => (
                <span
                  key={y}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 border border-white/15 text-xs font-semibold tabular-nums"
                >
                  <Trophy className="h-3.5 w-3.5 text-[#E5B842]" /> {y}
                </span>
              ))}
            </div>
          </div>

          <div className="md:col-span-5 rounded-xl overflow-hidden border border-white/15 aspect-[16/10]">
            <img
              src={PHOTOS.captain}
              alt="Rohit Sharma leading Mumbai Indians in the IPL"
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>
        </div>
      </div>

      <DataSnapshotNotice className="mb-6" />

      {/* IPL KPI Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-10">
        <StatCard label="IPL Titles (Captain)" value={IPL.titlesAsCaptain} accent />
        <StatCard
          label="Career IPL Runs"
          value={total.toLocaleString()}
          hint={`${STATS.IPL.matches} matches`}
        />
        <StatCard
          label="Best Season"
          value={`${best.runs} runs`}
          hint={`Season ${best.season} (MI)`}
        />
        <StatCard
          label="IPL Seasons"
          value={IPL.seasons.length}
          hint="DC (2008–10) · MI (2011–24)"
        />
        <StatCard label="Highest Score" value={STATS.IPL.highest} />
        <StatCard label="Average" value={STATS.IPL.average.toFixed(1)} />
        <StatCard label="Strike Rate" value={STATS.IPL.strikeRate.toFixed(1)} />
        <StatCard label="IPL Sixes" value={STATS.IPL.sixes} />
      </div>

      {/* Season-by-season chart */}
      <div className="editorial-card min-w-0 overflow-hidden rounded-xl p-5 sm:p-6 mb-10">
        <div className="mb-4">
          <h2 className="font-display text-lg font-bold text-foreground">
            Season-by-Season Runs (2008–2024)
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Total IPL runs across Deccan Chargers (2008–2010) and Mumbai Indians (2011–2024).
          </p>
        </div>
        <ClientOnlyChart height={320}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={IPL.seasons} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
              <defs>
                <linearGradient id="iplRunsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--gold)" stopOpacity={0.55} />
                  <stop offset="100%" stopColor="var(--gold)" stopOpacity={0.04} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="season" stroke="var(--muted-foreground)" fontSize={12} />
              <YAxis stroke="var(--muted-foreground)" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--popover)",
                  border: "1px solid var(--border)",
                  borderRadius: 10,
                  color: "var(--popover-foreground)",
                  fontSize: "12px",
                }}
              />
              <Area
                type="monotone"
                dataKey="runs"
                name="Runs"
                stroke="var(--gold)"
                strokeWidth={2.5}
                fill="url(#iplRunsGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </ClientOnlyChart>
      </div>

      {/* Season Breakdown Table & Memorable Innings */}
      <div className="grid lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 min-w-0 editorial-card rounded-xl p-5 sm:p-6">
          <h2 className="font-display text-lg font-bold text-foreground mb-1">
            Season-by-Season Log
          </h2>
          <p className="text-xs text-muted-foreground mb-4">
            Complete season totals compiled as of {DATA_AS_OF}.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-border text-[11px] uppercase tracking-wider text-muted-foreground">
                  <th className="py-2 pr-4 font-semibold">Season</th>
                  <th className="py-2 px-3 font-semibold">Franchise</th>
                  <th className="py-2 px-3 font-semibold text-right">Runs</th>
                  <th className="py-2 pl-3 font-semibold text-right">Title</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70 tabular-nums">
                {IPL.seasons.map((s) => {
                  const wonCaptainTitle = titleSet.has(s.season);
                  const wonDcTitle = s.season === "2009";
                  return (
                    <tr key={s.season} className="hover:bg-secondary/40 transition-colors">
                      <td className="py-2.5 pr-4 font-mono font-semibold">{s.season}</td>
                      <td className="py-2.5 px-3 text-muted-foreground">
                        {s.team === "DC" ? "Deccan Chargers" : "Mumbai Indians"}
                      </td>
                      <td className="py-2.5 px-3 text-right font-semibold text-foreground">
                        {s.runs}
                      </td>
                      <td className="py-2.5 pl-3 text-right">
                        {wonCaptainTitle ? (
                          <span className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-semibold bg-accent/20 text-gold-accent">
                            <Trophy className="h-3 w-3" /> Captain
                          </span>
                        ) : wonDcTitle ? (
                          <span className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium bg-secondary text-secondary-foreground">
                            Winner
                          </span>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section className="lg:col-span-5 min-w-0 space-y-4">
          <div className="editorial-card rounded-xl p-5 sm:p-6">
            <h2 className="font-display text-lg font-bold text-foreground mb-1">
              Memorable IPL Innings
            </h2>
            <p className="text-xs text-muted-foreground mb-4">
              Standout knocks for Mumbai Indians.
            </p>
            <div className="space-y-3">
              {IPL.bestInnings.map((b) => (
                <div
                  key={`${b.year}-${b.score}`}
                  className="rounded-xl border border-border/70 bg-secondary/35 p-4 flex items-center justify-between gap-4"
                >
                  <div>
                    <div className="text-sm font-semibold text-foreground">
                      vs {b.vs} · {b.year}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">{b.venue}</div>
                  </div>
                  <div className="font-display text-2xl font-extrabold text-gold-accent tabular-nums">
                    {b.score}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
