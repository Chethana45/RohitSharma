import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search as SearchIcon, ArrowUpRight, X } from "lucide-react";
import { GALLERY, IPL, RECORDS, STATS, TIMELINE, type Format } from "@/data/rohit";
import { PageShell, SectionHeader } from "@/components/ui-bits";

export const Route = createFileRoute("/search")({
  head: () => ({
    meta: [
      { title: "Search Archive — The Hitman" },
      {
        name: "description",
        content:
          "Search across Rohit Sharma's format statistics, world records, timeline milestones, IPL seasons, and gallery captions.",
      },
    ],
  }),
  component: SearchPage,
});

type ResultCategory =
  "All" | "Format Stat" | "Record" | "Milestone" | "IPL Season" | "IPL Innings" | "Gallery";

interface SearchResult {
  type: Exclude<ResultCategory, "All">;
  title: string;
  detail: string;
  to: "/stats" | "/records" | "/timeline" | "/ipl" | "/gallery";
}

const CATEGORIES: ResultCategory[] = [
  "All",
  "Format Stat",
  "Record",
  "Milestone",
  "IPL Season",
  "IPL Innings",
  "Gallery",
];

const QUICK_QUERIES = ["264", "World Cup", "2019", "Mumbai", "Double Century", "T20I"];

function SearchPage() {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState<ResultCategory>("All");

  const items: SearchResult[] = useMemo(() => {
    const formats = (Object.keys(STATS) as Format[]).map((fmt) => {
      const s = STATS[fmt];
      return {
        type: "Format Stat" as const,
        title: `${fmt} Career Statistics — ${s.runs.toLocaleString()} Runs`,
        detail: `${s.matches} matches · ${s.centuries} hundreds · ${s.fifties} fifties · HS ${s.highest} · Avg ${s.average} · SR ${s.strikeRate}`,
        to: "/stats" as const,
      };
    });

    return [
      ...formats,
      ...RECORDS.map((x) => ({
        type: "Record" as const,
        title: `${x.title} — ${x.value}`,
        detail: `${x.category} · ${x.note}`,
        to: "/records" as const,
      })),
      ...TIMELINE.map((x) => ({
        type: "Milestone" as const,
        title: `${x.year} · ${x.title}`,
        detail: `${x.category} · ${x.detail}`,
        to: "/timeline" as const,
      })),
      ...IPL.seasons.map((x) => ({
        type: "IPL Season" as const,
        title: `IPL ${x.season} (${x.team === "DC" ? "Deccan Chargers" : "Mumbai Indians"})`,
        detail: `${x.runs} runs`,
        to: "/ipl" as const,
      })),
      ...IPL.bestInnings.map((x) => ({
        type: "IPL Innings" as const,
        title: `${x.score} vs ${x.vs}`,
        detail: `${x.year} · ${x.venue}`,
        to: "/ipl" as const,
      })),
      ...GALLERY.map((g) => ({
        type: "Gallery" as const,
        title: g.caption,
        detail: `${g.category} · Photo: ${g.credit} (${g.license})`,
        to: "/gallery" as const,
      })),
    ];
  }, []);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    const byCategory = items.filter((item) => category === "All" || item.type === category);
    if (!query) {
      return category === "All" ? byCategory.slice(0, 12) : byCategory;
    }
    return byCategory.filter((item) =>
      `${item.title} ${item.detail} ${item.type}`.toLowerCase().includes(query),
    );
  }, [items, q, category]);

  return (
    <PageShell>
      <SectionHeader
        eyebrow="Archive Search"
        title="Search Career Data"
        description="Find statistics, records, timeline milestones, IPL seasons, and gallery photographs."
      />

      <div className="editorial-card rounded-xl p-2.5 flex items-center gap-2.5 mb-4 focus-within:ring-2 focus-within:ring-primary">
        <SearchIcon className="h-4 w-4 text-muted-foreground ml-2 shrink-0" />
        <input
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search: 264, World Cup, Mumbai, 2019, double century, Test..."
          aria-label="Search Rohit Sharma career archive"
          className="w-full bg-transparent outline-none py-1.5 text-sm text-foreground placeholder:text-muted-foreground"
        />
        {q && (
          <button
            type="button"
            onClick={() => setQ("")}
            aria-label="Clear search query"
            className="inline-flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg bg-secondary text-secondary-foreground hover:bg-muted transition-colors shrink-0"
          >
            <X className="h-3.5 w-3.5" /> Clear
          </button>
        )}
      </div>

      {/* Quick Suggestions */}
      <div className="flex flex-wrap items-center gap-2 mb-5">
        <span className="text-[11px] uppercase tracking-wider text-muted-foreground mr-1">
          Quick filters:
        </span>
        {QUICK_QUERIES.map((term) => (
          <button
            key={term}
            type="button"
            onClick={() => setQ(term)}
            className="text-xs px-2.5 py-1 rounded-md bg-secondary/70 hover:bg-secondary text-foreground transition-colors"
          >
            {term}
          </button>
        ))}
      </div>

      {/* Category Pills */}
      <div
        className="flex flex-wrap gap-2 mb-6"
        role="group"
        aria-label="Filter search results by type"
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            aria-pressed={category === cat}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              category === cat
                ? "bg-primary text-primary-foreground"
                : "editorial-card text-muted-foreground hover:text-foreground hover:bg-secondary"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="text-xs text-muted-foreground mb-3">
        {q.trim()
          ? `${filtered.length} result${filtered.length === 1 ? "" : "s"} for "${q.trim()}"`
          : category === "All"
            ? "Showing top archive highlights"
            : `Showing all ${filtered.length} ${category} entries`}
      </div>

      {filtered.length === 0 ? (
        <div className="editorial-card rounded-xl p-8 text-center text-sm text-muted-foreground">
          No matching entries found. Try another keyword or switch category to &ldquo;All&rdquo;.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-3">
          {filtered.map((r, i) => (
            <Link
              key={`${r.type}-${r.title}-${i}`}
              to={r.to}
              className="editorial-card rounded-xl p-4 hover:border-primary/50 transition-colors flex items-start justify-between gap-3 group"
            >
              <div className="min-w-0">
                <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-accent">
                  {r.type}
                </div>
                <div className="font-semibold text-sm text-foreground mt-1 group-hover:text-primary transition-colors">
                  {r.title}
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground mt-1">{r.detail}</div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary shrink-0 mt-0.5 transition-colors" />
            </Link>
          ))}
        </div>
      )}
    </PageShell>
  );
}
