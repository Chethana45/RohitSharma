import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X, Camera } from "lucide-react";
import { GALLERY, type GalleryCategory } from "@/data/rohit";
import { PageShell, SectionHeader } from "@/components/ui-bits";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Photo Gallery — The Hitman" },
      {
        name: "description",
        content:
          "Licensed photographs of Rohit Sharma across World Cup campaigns, IPL leadership, Test matches, and national honours.",
      },
    ],
  }),
  component: GalleryPage,
});

const CATEGORIES: GalleryCategory[] = ["All", "World Cup", "IPL & Test", "Honours & Portraits"];

function GalleryPage() {
  const [category, setCategory] = useState<GalleryCategory>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const items = GALLERY.filter((g) => category === "All" || g.category === category);

  const close = useCallback(() => setActiveIndex(null), []);
  const prev = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx - 1 + items.length) % items.length));
  }, [items.length]);
  const next = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, close, prev, next]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <PageShell>
      <SectionHeader
        eyebrow="Editorial Archive"
        title="Photo Gallery"
        description="Verified photographs of Rohit Sharma courtesy of Wikimedia Commons under CC BY-SA 4.0, CC BY 3.0, and GODL-India licenses."
      />

      <div className="flex flex-wrap gap-2 mb-7" role="group" aria-label="Filter gallery photos">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setCategory(cat);
              setActiveIndex(null);
            }}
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((g, i) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setActiveIndex(i)}
            className="group relative overflow-hidden rounded-xl editorial-card text-left focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <div className="aspect-[4/3] sm:aspect-[4/5] overflow-hidden bg-muted">
              <img
                src={g.src}
                alt={g.caption}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-3.5">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-gold-accent">
                {g.category}
              </div>
              <div className="text-sm font-medium text-foreground mt-1 line-clamp-2">
                {g.caption}
              </div>
              <div className="mt-2 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <Camera className="h-3 w-3 shrink-0" />
                <span className="truncate">
                  {g.credit} · {g.license}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            className="absolute top-4 right-4 h-10 w-10 rounded-lg bg-white/10 hover:bg-white/20 text-white grid place-items-center transition-colors"
            aria-label="Close lightbox"
          >
            <X className="h-5 w-5" />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 h-10 w-10 rounded-lg bg-white/10 hover:bg-white/20 text-white grid place-items-center transition-colors"
                aria-label="Previous photograph"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 h-10 w-10 rounded-lg bg-white/10 hover:bg-white/20 text-white grid place-items-center transition-colors"
                aria-label="Next photograph"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <figure
            className="max-w-4xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeItem.src}
              alt={activeItem.caption}
              className="w-full max-h-[75vh] object-contain rounded-xl"
            />
            <figcaption className="mt-4 text-center text-white max-w-2xl px-4">
              <div className="text-sm sm:text-base font-medium">{activeItem.caption}</div>
              <div className="mt-1 text-xs text-slate-300">
                Photo: {activeItem.credit} ({activeItem.sourceLabel} · {activeItem.license}) ·{" "}
                {activeIndex + 1} / {items.length}
              </div>
            </figcaption>
          </figure>
        </div>
      )}
    </PageShell>
  );
}
