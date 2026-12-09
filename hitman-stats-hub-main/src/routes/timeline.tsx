import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpDown } from "lucide-react";
import { TIMELINE, type TimelineCategory } from "@/data/rohit";
import { PageShell, SectionHeader } from "@/components/ui-bits";

export const Route = createFileRoute("/timeline")({
  head: () => ({
    meta: [
      { title: "Career Timeline — The Hitman" },
      {
        name: "description",
        content:
          "Chronological career milestones of Rohit Sharma from his 2007 international debut to the 2024 T20 World Cup triumph.",
      },
    ],
  }),
  component: TimelinePage,
});

const CATEGORIES: TimelineCategory[] = ["All", "Debut", "Milestone", "Captaincy", "ICC Trophy"];

function TimelinePage() {
  const [category, setCategory] = useState<TimelineCategory>("All");
  const [newestFirst, setNewestFirst] = useState(false);

  const filtered = TIMELINE.filter((t) => category === "All" || t.category === category);
  const events = newestFirst ? [...filtered].reverse() : filtered;

  return (
    <PageShell>
      <SectionHeader
        eyebrow="Chronology (2007–2024)"
        title="Career Timeline"
        description="From a teenage debutant in 2007 to lifting the ICC T20 World Cup as India captain in 2024."
        action={
          <button
            type="button"
            onClick={() => setNewestFirst((v) => !v)}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-3.5 py-2 text-xs font-medium text-foreground hover:bg-muted transition-colors"
          >
            <ArrowUpDown className="h-3.5 w-3.5 text-gold-accent" />
            {newestFirst ? "Latest First" : "Chronological"}
          </button>
        }
      />

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter timeline events">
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

      <div className="relative">
        <div
          className="absolute left-3.5 md:left-1/2 top-0 bottom-0 w-px bg-border"
          aria-hidden="true"
        />
        <div className="space-y-6">
          {events.map((t, i) => {
            const left = i % 2 === 0;
            return (
              <div
                key={`${t.year}-${t.title}`}
                className="relative md:grid md:grid-cols-2 md:gap-8"
              >
                <div
                  className={`pl-10 md:pl-0 ${
                    left ? "md:pr-10 md:text-right" : "md:col-start-2 md:pl-10"
                  }`}
                >
                  <article className="editorial-card rounded-xl p-5 inline-block w-full max-w-xl text-left">
                    <div
                      className={`flex items-center gap-2 flex-wrap ${
                        left ? "md:justify-end" : "justify-start"
                      }`}
                    >
                      <span className="font-mono text-xs font-bold text-gold-accent">{t.year}</span>
                      <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-secondary text-secondary-foreground">
                        {t.category}
                      </span>
                    </div>
                    <h2
                      className={`font-display text-base sm:text-lg font-bold text-foreground mt-1.5 ${
                        left ? "md:text-right" : ""
                      }`}
                    >
                      {t.title}
                    </h2>
                    <p
                      className={`text-sm text-muted-foreground mt-1 leading-relaxed ${
                        left ? "md:text-right" : ""
                      }`}
                    >
                      {t.detail}
                    </p>
                  </article>
                </div>
                <div
                  className="absolute left-3.5 md:left-1/2 top-6 -translate-x-1/2 h-3.5 w-3.5 rounded-full accent-gold-bar ring-4 ring-background"
                  aria-hidden="true"
                />
              </div>
            );
          })}
        </div>
      </div>
    </PageShell>
  );
}
