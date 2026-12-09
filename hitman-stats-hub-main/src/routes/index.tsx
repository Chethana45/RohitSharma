import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";
import {
  Trophy,
  Target,
  Crown,
  Flame,
  ArrowRight,
  Award,
  Calendar,
  ChevronRight,
} from "lucide-react";
import {
  PHOTOS,
  STATS,
  DATA_AS_OF,
  INTERNATIONAL_TOTALS,
  FORMAT_RUNS,
  ODI_RUNS_BY_YEAR,
  RECORDS,
  TIMELINE,
} from "@/data/rohit";
import {
  AnimatedNumber,
  ClientOnlyChart,
  DataSnapshotNotice,
  StatCard,
} from "@/components/ui-bits";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Hitman — Rohit Sharma Career Dashboard" },
      {
        name: "description",
        content:
          "Verified career statistics, records, IPL history, and timeline for Rohit Sharma, India's ODI & Test captain and 2024 T20 World Cup winner.",
      },
    ],
  }),
  component: Home,
});

const FORMAT_BAR_COLORS = ["#2563eb", "#d4af37", "#10b981", "#c81e32"];

const chartTooltipStyle: React.CSSProperties = {
  backgroundColor: "var(--popover)",
  border: "1px solid var(--border)",
  borderRadius: 10,
  color: "var(--popover-foreground)",
  fontSize: "12px",
};

function Home() {
  const [chartTab, setChartTab] = useState<"formats" | "odi">("odi");
  const featuredRecords = RECORDS.slice(0, 4);
  const recentHighlights = TIMELINE.slice(-4).reverse();

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden editorial-hero border-b border-white/10">
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:pt-16 lg:pb-24 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 anim-fade-up text-white">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/90">
              <Crown className="h-3.5 w-3.5 text-[#E5B842]" />
              India Captain · Jersey #45
            </div>

            <h1 className="mt-5 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.03]">
              Rohit Sharma
              <span className="block text-[#E5B842] mt-1.5">The Hitman</span>
            </h1>

            <p className="mt-4 max-w-xl text-slate-300 text-base sm:text-lg leading-relaxed">
              Era-defining international opener, five-time IPL champion skipper, and captain of
              India&apos;s 2024 ICC T20 World Cup triumph.
            </p>

            {/* 2019 WC Editorial Highlight Strip */}
            <div className="mt-6 rounded-xl bg-white/[0.06] border border-[#E5B842]/35 p-4 max-w-xl">
              <div className="flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E5B842] mb-2.5">
                <span>ICC Cricket World Cup 2019 · Landmark Campaign</span>
                <span className="text-slate-300">9 Innings</span>
              </div>
              <div className="grid grid-cols-3 gap-2 sm:gap-3 border-t border-white/10 pt-3">
                <div>
                  <div className="font-display text-xl sm:text-2xl font-bold text-white tabular-nums">
                    648
                  </div>
                  <div className="text-[10px] sm:text-[11px] uppercase tracking-wider text-slate-300 mt-0.5">
                    Runs
                  </div>
                </div>
                <div>
                  <div className="font-display text-xl sm:text-2xl font-bold text-white tabular-nums">
                    5
                  </div>
                  <div className="text-[10px] sm:text-[11px] uppercase tracking-wider text-slate-300 mt-0.5">
                    Centuries
                  </div>
                </div>
                <div>
                  <div className="font-display text-xl sm:text-2xl font-bold text-[#E5B842] tabular-nums">
                    #1
                  </div>
                  <div className="text-[10px] sm:text-[11px] uppercase tracking-wider text-slate-300 mt-0.5">
                    Top Scorer
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/stats"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg accent-gold-bar text-[#101828] text-sm font-semibold shadow-sm hover:opacity-95 transition-opacity"
              >
                Explore Career Stats <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/records"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white text-sm font-medium hover:bg-white/15 transition-colors"
              >
                Hall of Records
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative anim-fade-up">
            <div className="relative rounded-2xl overflow-hidden border border-[#E5B842]/35 bg-[#080f1f] shadow-2xl aspect-[4/3] sm:aspect-[16/11]">
              <img
                src={PHOTOS.hero}
                alt="Rohit Sharma batting for India during the ICC Cricket World Cup 2015 vs UAE"
                className="w-full h-full object-cover object-center"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060c18]/90 via-black/20 to-transparent" />
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-black/70 text-[10px] font-medium uppercase tracking-[0.16em] text-white/90 border border-white/15">
                ICC Cricket World Cup · Wikimedia Commons
              </div>
              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5">
                <div className="text-[#E5B842] text-[11px] font-semibold uppercase tracking-[0.18em]">
                  India · #45 · Right-hand Bat
                </div>
                <div className="text-white font-display text-xl sm:text-2xl font-bold mt-0.5">
                  Rohit Gurunath Sharma
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK KPI STRIP */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <StatCard
            label="ODI Matches"
            value={<AnimatedNumber value={STATS.ODI.matches} />}
            hint="Highest Score: 264 (World Record)"
            icon={<Target className="h-4 w-4" />}
          />
          <StatCard
            label="Total Int'l Runs"
            value={<AnimatedNumber value={INTERNATIONAL_TOTALS.runs} />}
            hint="ODI + Test + T20I combined"
            icon={<Flame className="h-4 w-4" />}
            accent
          />
          <StatCard
            label="Int'l Centuries"
            value={<AnimatedNumber value={INTERNATIONAL_TOTALS.centuries} />}
            hint={`${STATS.ODI.centuries} ODI · ${STATS.Test.centuries} Test · ${STATS.T20I.centuries} T20I`}
            icon={<Trophy className="h-4 w-4" />}
          />
          <StatCard
            label="ICC Trophies"
            value="3"
            hint="2007 T20 WC · 2013 CT · 2024 T20 WC (C)"
            icon={<Crown className="h-4 w-4" />}
          />
        </div>
      </section>

      {/* MAIN CONTENT GRID: PROFILE + PERFORMANCE CHART */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12">
        <DataSnapshotNotice className="mb-6" />

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Performance Chart */}
          <div className="lg:col-span-8 min-w-0 overflow-hidden editorial-card rounded-xl p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-accent">
                  Performance Analytics
                </div>
                <h2 className="font-display text-xl font-bold text-foreground mt-0.5">
                  {chartTab === "odi"
                    ? "ODI Runs by Calendar Year (2013–2024)"
                    : "Career Runs by Format"}
                </h2>
              </div>
              <div className="inline-flex rounded-lg border border-border bg-secondary/50 p-1 self-start">
                <button
                  type="button"
                  onClick={() => setChartTab("odi")}
                  aria-pressed={chartTab === "odi"}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                    chartTab === "odi"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  ODI Yearly
                </button>
                <button
                  type="button"
                  onClick={() => setChartTab("formats")}
                  aria-pressed={chartTab === "formats"}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                    chartTab === "formats"
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  By Format
                </button>
              </div>
            </div>

            <ClientOnlyChart height={280}>
              <ResponsiveContainer width="100%" height="100%">
                {chartTab === "odi" ? (
                  <BarChart
                    data={ODI_RUNS_BY_YEAR}
                    margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                    <XAxis dataKey="year" stroke="var(--muted-foreground)" fontSize={12} />
                    <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                    <Tooltip contentStyle={chartTooltipStyle} />
                    <Bar
                      dataKey="runs"
                      name="ODI Runs"
                      fill="var(--india-blue)"
                      radius={[5, 5, 0, 0]}
                    />
                  </BarChart>
                ) : (
                  <BarChart data={FORMAT_RUNS} margin={{ top: 8, right: 8, left: -8, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                    <XAxis dataKey="format" stroke="var(--muted-foreground)" fontSize={12} />
                    <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                    <Tooltip contentStyle={chartTooltipStyle} />
                    <Bar dataKey="runs" name="Career Runs" radius={[5, 5, 0, 0]}>
                      {FORMAT_RUNS.map((entry, idx) => (
                        <Cell key={entry.format} fill={FORMAT_BAR_COLORS[idx]} />
                      ))}
                    </Bar>
                  </BarChart>
                )}
              </ResponsiveContainer>
            </ClientOnlyChart>

            <div className="mt-4 pt-3 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
              <span>Peak ODI year: 2019 (1,490 runs, 7 hundreds)</span>
              <Link
                to="/stats"
                className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
              >
                Full statistical breakdown <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Player Profile */}
          <aside className="lg:col-span-4 min-w-0 editorial-card rounded-xl p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3.5 mb-5">
                <img
                  src={PHOTOS.portrait}
                  alt="Rohit Sharma portrait"
                  className="h-14 w-14 rounded-xl object-cover border border-border shrink-0"
                  loading="lazy"
                />
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-accent">
                    Player Profile
                  </div>
                  <div className="font-display text-lg font-bold text-foreground">
                    Rohit G. Sharma
                  </div>
                </div>
              </div>

              <div className="divide-y divide-border/70">
                <Fact k="Born" v="30 April 1987, Nagpur" />
                <Fact k="Role" v="Opening Batter · Captain" />
                <Fact k="Batting Style" v="Right-hand bat" />
                <Fact k="Bowling Style" v="Right-arm off break" />
                <Fact k="IPL Franchise" v="Mumbai Indians" />
                <Fact k="International Debut" v="2007 (ODI & T20I)" />
                <Fact k="Snapshot Date" v={DATA_AS_OF} />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {["Opener", "5× IPL Champion", "T20 WC 2024 Winner", "3× ODI 200s"].map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </aside>
        </div>
      </section>

      {/* FEATURED RECORDS & RECENT CAREER MILESTONES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-10 grid lg:grid-cols-2 gap-6">
        <div className="editorial-card rounded-xl p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-gold-accent" />
              <h2 className="font-display text-lg font-bold">Featured World Records</h2>
            </div>
            <Link to="/records" className="text-xs font-medium text-primary hover:underline">
              All records
            </Link>
          </div>

          <div className="space-y-3">
            {featuredRecords.map((rec) => (
              <div
                key={rec.title}
                className="flex items-start justify-between gap-4 rounded-lg border border-border/70 bg-secondary/35 p-3.5"
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-foreground">{rec.title}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{rec.note}</div>
                </div>
                <div className="font-display text-base sm:text-lg font-bold text-gold-accent tabular-nums shrink-0">
                  {rec.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="editorial-card rounded-xl p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-primary" />
              <h2 className="font-display text-lg font-bold">Recent Career Milestones</h2>
            </div>
            <Link to="/timeline" className="text-xs font-medium text-primary hover:underline">
              Full timeline
            </Link>
          </div>

          <div className="space-y-3">
            {recentHighlights.map((item) => (
              <div
                key={`${item.year}-${item.title}`}
                className="flex items-start gap-3.5 rounded-lg border border-border/70 bg-secondary/35 p-3.5"
              >
                <span className="rounded-md bg-primary/15 px-2.5 py-1 font-mono text-xs font-semibold text-primary shrink-0">
                  {item.year}
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-foreground">{item.title}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{item.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function Fact({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 py-2">
      <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
        {k}
      </div>
      <div className="text-sm font-medium text-foreground text-right">{v}</div>
    </div>
  );
}
