import { Link, useRouterState } from "@tanstack/react-router";
import { Moon, Sun, Search, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useTheme } from "./theme-provider";
import { DATA_AS_OF, DATA_SOURCE } from "@/data/rohit";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/stats", label: "Stats" },
  { to: "/timeline", label: "Timeline" },
  { to: "/ipl", label: "IPL" },
  { to: "/records", label: "Records" },
  { to: "/gallery", label: "Gallery" },
  { to: "/fan-zone", label: "Fan Zone" },
  { to: "/search", label: "Search" },
] as const;

export function NavBar() {
  const { theme, toggle } = useTheme();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
          <div className="h-9 w-9 rounded-lg accent-gold-bar grid place-items-center font-display font-extrabold text-sm text-[#101828] shadow-sm">
            45
          </div>
          <div className="leading-tight">
            <div className="font-display font-bold text-sm tracking-tight text-foreground">
              The Hitman
            </div>
            <div className="hidden sm:block text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Rohit Sharma · Career Analytics
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {NAV.map((n) => {
            const active = n.to === "/" ? path === "/" : path.startsWith(n.to);
            return (
              <Link
                key={n.to}
                to={n.to}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-sm font-medium transition-colors",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary",
                )}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 shrink-0">
          <Link
            to="/search"
            className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border/70 hover:bg-secondary transition-colors"
            aria-label="Search career records"
            title="Search"
          >
            <Search className="h-4 w-4" />
          </Link>
          <button
            type="button"
            onClick={toggle}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-border/70 hover:bg-secondary transition-colors"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden h-9 w-9 inline-flex items-center justify-center rounded-lg border border-border/70 hover:bg-secondary transition-colors"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-border bg-card px-4 py-3 grid grid-cols-2 gap-2"
        >
          {NAV.map((n) => {
            const active = n.to === "/" ? path === "/" : path.startsWith(n.to);
            return (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary/60 text-foreground hover:bg-secondary",
                )}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-card/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md accent-gold-bar font-display text-xs font-extrabold text-[#101828]">
              45
            </span>
            <span className="font-display font-bold text-base">The Hitman — Rohit Sharma</span>
          </div>
          <p className="text-xs text-muted-foreground mt-2.5 leading-relaxed max-w-sm">
            Independent cricket analytics and career archive dedicated to Rohit Gurunath Sharma. Not
            affiliated with the BCCI, ICC, or Mumbai Indians.
          </p>
        </div>

        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground mb-3">
            Explore Sections
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="text-muted-foreground hover:text-foreground transition-colors py-0.5"
              >
                {n.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="text-xs text-muted-foreground space-y-2">
          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground">
            Data & Media Attribution
          </div>
          <p>
            <span className="font-medium text-foreground">Data snapshot:</span> {DATA_AS_OF}{" "}
            (historical static archive, not a live feed).
          </p>
          <p>
            <span className="font-medium text-foreground">Statistics source:</span> {DATA_SOURCE}.
          </p>
          <p>
            <span className="font-medium text-foreground">Photographs:</span> Wikimedia Commons
            under CC BY-SA 4.0, CC BY 3.0, and GODL-India licenses.
          </p>
        </div>
      </div>
    </footer>
  );
}
