import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Award, Crown, Globe, Trophy } from "lucide-react";
import { RECORDS, type RecordCategory } from "@/data/rohit";
import { DataSnapshotNotice, PageShell, SectionHeader } from "@/components/ui-bits";

export const Route = createFileRoute("/records")({
  head: () => ({
    meta: [
      { title: "Hall of Records — The Hitman" },
      {
        name: "description",
        content:
          "Verified world records, ICC tournament honours, and IPL leadership achievements of Rohit Sharma.",
      },
    ],
  }),
  component: RecordsPage,
});

const CATEGORIES: RecordCategory[] = ["All", "World Records", "ICC Honours", "IPL Leadership"];

function getCategoryIcon(category: Exclude<RecordCategory, "All">) {
  switch (category) {
    case "World Records":
      return <Globe className="h-5 w-5 text-[#101828]" />;
    case "ICC Honours":
      return <Trophy className="h-5 w-5 text-[#101828]" />;
    case "IPL Leadership":
      return <Crown className="h-5 w-5 text-[#101828]" />;
  }
}

function RecordsPage() {
  const [category, setCategory] = useState<RecordCategory>("All");
  const visible = RECORDS.filter((r) => category === "All" || r.category === category);

  return (
    <PageShell>
      <SectionHeader
        eyebrow="Hall of Records"
        title="Major Records & ICC Honours"
        description="Verified career milestones and championship achievements — anchored by the world-record 264."
        action={<DataSnapshotNotice />}
      />

      <div
        className="flex flex-wrap gap-2 mb-7"
        role="group"
        aria-label="Filter records by category"
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            aria-pressed={category === cat}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              category === cat
                ? "bg-primary text-primary-foreground"
                : "editorial-card text-muted-foreground hover:text-foreground hover:bg-secondary"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4 sm:gap-5">
        {visible.map((r) => (
          <article
            key={r.title}
            className="editorial-card rounded-xl p-5 sm:p-6 hover:border-primary/40 transition-colors"
          >
            <div className="flex items-start gap-4">
              <div className="h-11 w-11 rounded-lg accent-gold-bar grid place-items-center shrink-0">
                {getCategoryIcon(r.category) ?? <Award className="h-5 w-5 text-[#101828]" />}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-accent">
                    {r.category}
                  </span>
                </div>
                <h2 className="text-sm sm:text-base font-semibold text-foreground mt-1">
                  {r.title}
                </h2>
                <div className="font-display text-2xl sm:text-3xl font-extrabold text-gold-accent mt-2 tabular-nums">
                  {r.value}
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1.5">{r.note}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
