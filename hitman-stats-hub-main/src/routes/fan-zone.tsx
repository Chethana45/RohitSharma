import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ThumbsUp, MessageCircle, Send, Check, X as XIcon, RotateCcw, Trash2 } from "lucide-react";
import { FAVORITE_INNINGS, QUIZ } from "@/data/rohit";
import { PageShell, SectionHeader } from "@/components/ui-bits";

export const Route = createFileRoute("/fan-zone")({
  head: () => ({
    meta: [
      { title: "Fan Zone — The Hitman" },
      {
        name: "description",
        content:
          "Vote for your favorite Rohit Sharma innings, test your knowledge in the Hitman Quiz, and share comments.",
      },
    ],
  }),
  component: FanZone,
});

type Comment = { id: string; name: string; text: string; ts: number };

const DEFAULT_SEED_VOTES: Record<string, number> = {
  "264": 142,
  "209": 88,
  "208": 76,
  "140wc": 121,
  t20wc24: 95,
};

function safeParseJson<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function FanZone() {
  const [votes, setVotes] = useState<Record<string, number>>(DEFAULT_SEED_VOTES);
  const [voted, setVoted] = useState<string | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [name, setName] = useState("");
  const [text, setText] = useState("");

  useEffect(() => {
    try {
      const savedVotes = localStorage.getItem("rs_votes");
      const savedComments = localStorage.getItem("rs_comments");
      const savedChoice = localStorage.getItem("rs_voted");

      if (savedVotes) {
        setVotes(safeParseJson<Record<string, number>>(savedVotes, DEFAULT_SEED_VOTES));
      } else {
        localStorage.setItem("rs_votes", JSON.stringify(DEFAULT_SEED_VOTES));
      }

      if (savedComments) {
        const parsed = safeParseJson<Comment[]>(savedComments, []);
        setComments(
          parsed.map((c, idx) => ({
            id: c.id ?? `${c.ts}-${idx}`,
            name: c.name,
            text: c.text,
            ts: c.ts,
          })),
        );
      }

      if (savedChoice) {
        setVoted(savedChoice);
      }
    } catch {
      // Ignore storage access errors in restricted modes.
    }
  }, []);

  const totalVotes = Object.values(votes).reduce((a, b) => a + b, 0);

  const vote = (id: string) => {
    if (voted) {
      toast.info("You already voted. Use Reset Vote if you want to change your pick.");
      return;
    }
    const next = { ...votes, [id]: (votes[id] ?? 0) + 1 };
    setVotes(next);
    setVoted(id);
    try {
      localStorage.setItem("rs_votes", JSON.stringify(next));
      localStorage.setItem("rs_voted", id);
    } catch {
      // Ignore storage failures.
    }
    toast.success("Vote recorded!");
  };

  const resetVote = () => {
    if (!voted) return;
    const next = {
      ...votes,
      [voted]: Math.max(0, (votes[voted] ?? 1) - 1),
    };
    setVotes(next);
    setVoted(null);
    try {
      localStorage.setItem("rs_votes", JSON.stringify(next));
      localStorage.removeItem("rs_voted");
    } catch {
      // Ignore storage failures.
    }
    toast.success("Vote cleared — you can pick again.");
  };

  const addComment = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanText = text.trim();
    if (!cleanName || !cleanText) {
      toast.error("Please enter both your name and a message.");
      return;
    }
    const entry: Comment = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: cleanName,
      text: cleanText,
      ts: Date.now(),
    };
    const next = [entry, ...comments].slice(0, 50);
    setComments(next);
    try {
      localStorage.setItem("rs_comments", JSON.stringify(next));
    } catch {
      // Ignore storage failures.
    }
    setText("");
    toast.success("Comment posted");
  };

  const deleteComment = (id: string) => {
    const next = comments.filter((c) => c.id !== id);
    setComments(next);
    try {
      localStorage.setItem("rs_comments", JSON.stringify(next));
    } catch {
      // Ignore storage failures.
    }
    toast.success("Comment removed");
  };

  return (
    <PageShell>
      <SectionHeader
        eyebrow="Interactive"
        title="Fan Zone"
        description="Vote for your favorite Hitman innings, test your cricket trivia knowledge, and share your favorite moments."
      />

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Voting Poll */}
        <section className="editorial-card rounded-xl p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <ThumbsUp className="h-4 w-4 text-gold-accent" />
              <h2 className="font-display text-lg font-bold">Favorite Rohit Innings</h2>
            </div>
            {voted && (
              <button
                type="button"
                onClick={resetVote}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset vote
              </button>
            )}
          </div>

          <div className="space-y-2.5">
            {FAVORITE_INNINGS.map((opt) => {
              const v = votes[opt.id] ?? 0;
              const pct = totalVotes ? Math.round((v / totalVotes) * 100) : 0;
              const isVoted = voted === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => vote(opt.id)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-colors relative overflow-hidden ${
                    isVoted
                      ? "border-gold/60 bg-secondary/70"
                      : "border-border bg-secondary/40 hover:bg-secondary/75"
                  }`}
                >
                  <div
                    className="absolute inset-y-0 left-0 bg-primary/20 transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                  <div className="relative flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-foreground flex items-center gap-1.5">
                      {isVoted && <Check className="h-4 w-4 text-gold-accent shrink-0" />}
                      {opt.label}
                    </span>
                    <span className="text-xs font-mono text-muted-foreground tabular-nums shrink-0">
                      {v} · {pct}%
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
          <p className="text-[11px] text-muted-foreground mt-3">
            Total poll votes: {totalVotes.toLocaleString()} (stored locally in your browser).
          </p>
        </section>

        {/* Trivia Quiz */}
        <Quiz />
      </div>

      {/* Fan Comments */}
      <section className="editorial-card rounded-xl p-5 sm:p-6 mt-6">
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <MessageCircle className="h-4 w-4 text-gold-accent" />
            <h2 className="font-display text-lg font-bold">Fan Comments</h2>
          </div>
          <span className="text-xs text-muted-foreground tabular-nums">
            {comments.length} {comments.length === 1 ? "note" : "notes"}
          </span>
        </div>

        <form onSubmit={addComment} className="grid sm:grid-cols-[1fr_2fr_auto] gap-2.5 mb-5">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            aria-label="Your name"
            className="px-3.5 py-2.5 rounded-lg bg-secondary/50 border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            maxLength={40}
          />
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Share your favorite Hitman moment..."
            aria-label="Share your favorite Hitman moment"
            className="px-3.5 py-2.5 rounded-lg bg-secondary/50 border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            maxLength={240}
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            <Send className="h-4 w-4" /> Post
          </button>
        </form>

        <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
          {comments.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border py-8 text-center text-sm text-muted-foreground">
              No comments yet. Share your favorite Rohit Sharma memory above.
            </div>
          ) : (
            comments.map((c) => (
              <div
                key={c.id}
                className="p-3.5 rounded-xl border border-border/70 bg-secondary/35 flex items-start justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="text-sm font-semibold text-foreground">{c.name}</span>
                    <span className="text-[11px] text-muted-foreground">
                      {new Date(c.ts).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-sm mt-1 text-foreground/90 break-words">{c.text}</p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteComment(c.id)}
                  aria-label={`Delete comment by ${c.name}`}
                  className="p-1.5 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors shrink-0"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))
          )}
        </div>
      </section>
    </PageShell>
  );
}

function Quiz() {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const q = QUIZ[idx];

  const choose = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === q.answer) setScore((s) => s + 1);
  };

  const next = () => {
    setPicked(null);
    if (idx + 1 >= QUIZ.length) setDone(true);
    else setIdx((n) => n + 1);
  };

  const reset = () => {
    setIdx(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  };

  const progressPct = done
    ? 100
    : Math.round(((idx + (picked !== null ? 1 : 0)) / QUIZ.length) * 100);

  return (
    <section className="editorial-card rounded-xl p-5 sm:p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display text-lg font-bold">Hitman Trivia Quiz</h2>
          <div className="text-xs font-mono text-muted-foreground tabular-nums">
            {done ? "Completed" : `Question ${idx + 1} / ${QUIZ.length}`}
          </div>
        </div>

        <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden mb-5">
          <div
            className="h-full accent-gold-bar transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {!done ? (
          <>
            <div className="font-medium text-base text-foreground mb-4">{q.q}</div>
            <div className="space-y-2">
              {q.options.map((o, i) => {
                const isAnswer = i === q.answer;
                const isPicked = picked === i;
                const reveal = picked !== null;
                return (
                  <button
                    key={o}
                    type="button"
                    disabled={reveal}
                    onClick={() => choose(i)}
                    className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-colors flex items-center justify-between gap-2 ${
                      reveal && isAnswer
                        ? "bg-emerald-500/15 border-emerald-500/50 text-foreground font-medium"
                        : reveal && isPicked && !isAnswer
                          ? "bg-destructive/15 border-destructive/50 text-foreground"
                          : "bg-secondary/45 hover:bg-secondary border-border text-foreground"
                    }`}
                  >
                    <span>{o}</span>
                    {reveal && isAnswer && <Check className="h-4 w-4 text-emerald-500 shrink-0" />}
                    {reveal && isPicked && !isAnswer && (
                      <XIcon className="h-4 w-4 text-destructive shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
            {picked !== null && (
              <button
                type="button"
                onClick={next}
                className="mt-4 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                {idx + 1 >= QUIZ.length ? "View Final Score" : "Next Question"}
              </button>
            )}
          </>
        ) : (
          <div className="text-center py-6">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-accent">
              Final Score
            </div>
            <div className="font-display text-5xl font-extrabold text-gold-accent mt-2 tabular-nums">
              {score} / {QUIZ.length}
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              {score === QUIZ.length
                ? "Perfect score — true Hitman encyclopaedia!"
                : score >= 3
                  ? "Solid knowledge of Rohit Sharma's career milestones."
                  : "Explore the Records and Timeline pages, then try again!"}
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-secondary text-sm font-medium hover:bg-muted transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Play Again
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
