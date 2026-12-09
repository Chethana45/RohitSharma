import { useEffect, useState, type ReactNode } from "react";
import { Info } from "lucide-react";
import { DATA_AS_OF, DATA_SOURCE } from "@/data/rohit";
import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  hint,
  icon,
  accent = false,
  className,
}: {
  label: string;
  value: ReactNode;
  hint?: string;
  icon?: ReactNode;
  accent?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "editorial-card rounded-xl p-5 transition-colors hover:border-primary/40",
        accent && "ring-gold-subtle border-gold/40",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          {label}
        </div>
        {icon && (
          <div className={cn("shrink-0", accent ? "text-gold-accent" : "text-primary")}>{icon}</div>
        )}
      </div>
      <div
        className={cn(
          "mt-2.5 font-display text-2xl sm:text-3xl font-bold leading-none tabular-nums tracking-tight",
          accent ? "text-gold-accent" : "text-foreground",
        )}
      >
        {value}
      </div>
      {hint && <div className="mt-2 text-xs text-muted-foreground leading-snug">{hint}</div>}
    </div>
  );
}

export function AnimatedNumber({ value, duration = 700 }: { value: number; duration?: number }) {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      return;
    }

    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value, duration]);

  return <>{display.toLocaleString()}</>;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-7 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 border-b border-border pb-4">
      <div className="min-w-0">
        {eyebrow && (
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-accent mb-1.5">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-crimson" aria-hidden="true" />
            {eyebrow}
          </div>
        )}
        <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground">
          {title}
        </h1>
        {description && (
          <p className="mt-1.5 text-sm sm:text-base text-muted-foreground max-w-2xl">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 anim-fade-up">
      {children}
    </div>
  );
}

export function DataSnapshotNotice({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border border-border bg-secondary/50 px-3.5 py-2 text-xs text-muted-foreground",
        className,
      )}
    >
      <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
        <Info className="h-3.5 w-3.5 text-gold-accent shrink-0" />
        Static Archive · Updated {DATA_AS_OF}
      </span>
      <span className="hidden sm:inline text-border">|</span>
      <span>Source: {DATA_SOURCE}</span>
    </div>
  );
}

export function ClientOnlyChart({
  height = 300,
  children,
}: {
  height?: number;
  children: ReactNode;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className="w-full rounded-lg bg-muted/40 animate-pulse"
        style={{ height }}
        aria-label="Loading chart"
      />
    );
  }

  return (
    <div className="w-full min-w-0 overflow-hidden" style={{ height }}>
      {children}
    </div>
  );
}
