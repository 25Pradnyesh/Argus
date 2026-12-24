import Link from "next/link";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { OfficeScene, VaultScene } from "@/components/scenes";
import { ArrowRight } from "lucide-react";
import { AGENT_ROSTER } from "@/lib/agents";
import { getPublicStats, listSealedDecisions } from "@/lib/decisions";
import { DecisionCard } from "@/components/decision-card";
import { VoteBadge } from "@/components/vote-badge";
import { timeAgo } from "@/lib/format";


const STEPS = [
  {
    title: "Snapshot",
    dot: "bg-dot-yellow",
    body: "Live price, ~210 days of history, technical indicators and sentiment are captured once and SHA-256 hashed.",
  },
  {
    title: "Deliberate",
    dot: "bg-dot-blue",
    body: "Five analysts with distinct, versioned frameworks vote independently on the same snapshot — no shared context, no groupthink.",
  },
  {
    title: "Consensus",
    dot: "bg-dot-purple",
    body: "Votes are combined by a deterministic, published formula. Splits and missing analysts are flagged, never hidden.",
  },
  {
    title: "Seal",
    dot: "bg-dot-green",
    body: "The decision, data hash and prompt hash are written to Monad. The full reasoning lives off-chain, bound by hash.",
  },
];

async function loadHome() {
  try {
    const [stats, recent] = await Promise.all([getPublicStats(), listSealedDecisions({ pageSize: 6 })]);
    return { stats, recent: recent.items, failed: false };
  } catch (error) {
    console.error("Landing page: live data unavailable", error);
    return { stats: null, recent: [], failed: true };
  }
}

export default async function LandingPage() {
  const { stats, recent, failed } = await loadHome();
  const featured = recent[0];

  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 md:pt-16">
        <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs text-muted-foreground">
          <span className="size-2 rounded-full bg-success" /> Live on Monad testnet
        </p>
        <h1 className="rise-in mt-6 max-w-3xl font-serif text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
          An AI investment committee you can audit.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Five independent analysts debate every asset. Their votes, reasoning and the exact data they saw are hashed and
          sealed on-chain — and every analyst&apos;s track record is scored in public.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/signup" className="inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-semibold text-background hover:bg-foreground/90">
            Start analyzing <ArrowRight className="size-4" />
          </Link>
          <Link href="/decisions" className="inline-flex h-12 items-center rounded-full border border-border bg-surface px-6 text-sm">
            Browse sealed decisions
          </Link>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">Free starter credits · No card required · Not financial advice</p>

        <div className="relative mt-8">
          <OfficeScene />
          {featured && (
            <Link href={`/d/${featured.id}`} className="mt-2 block w-full rounded-xl border border-border bg-surface p-4 sm:absolute sm:bottom-6 sm:left-6 sm:w-64">
              <p className="flex justify-between gap-2 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                Latest sealed decision <span>{timeAgo(featured.sealedAt ?? featured.createdAt)}</span>
              </p>
              <p className="mt-2 flex items-center gap-2">
                <span className="font-mono text-lg font-bold">{featured.asset}</span>
                <VoteBadge vote={featured.recommendation} />
                <span className="tabular font-mono text-sm">{featured.confidence.toFixed(1)}%</span>
              </p>
              <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                View votes, reasoning & proof <ArrowRight className="size-3" />
              </p>
            </Link>
          )}
        </div>
      </section>

      {failed && (
        <p role="status" className="mx-auto mt-6 max-w-7xl px-4 text-sm text-warning sm:px-6">
          Live feed unavailable: sealed decisions and counts could not be loaded. Refresh to try again.
        </p>
      )}

      {/* Stats */}
      <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-6 sm:px-6 md:grid-cols-4">
        {[
          stats && stats.sealedDecisions > 0
            ? (["Decisions sealed", stats.sealedDecisions, "bg-dot-orange"] as const)
            : (["Decision record", failed ? "Unavailable" : "Open ledger", "bg-dot-orange"] as const),
          stats && stats.assetsCovered > 0
            ? (["Assets covered", stats.assetsCovered, "bg-dot-blue"] as const)
            : (["Assets supported", "100+", "bg-dot-blue"] as const),
          ["Independent analysts", AGENT_ROSTER.length, "bg-dot-purple"] as const,
          ["Inputs hashed", "100%", "bg-dot-green"] as const,
        ].map(([label, value, dot]) => (
          <div key={label} className="rounded-xl border border-border bg-surface p-5">
            <dt className="flex justify-between gap-2 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
              {label} <span className={`size-2 rounded-full ${dot}`} />
            </dt>
            <dd className="mt-2 font-mono text-3xl font-bold">
              {value.toLocaleString("en-US")}
            </dd>
          </div>
        ))}
      </dl>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">How it works</p>
        <h2 className="mt-2 max-w-2xl font-serif text-3xl">From raw market data to a decision anyone can re-check</h2>
        <ol className="mt-10 grid gap-4 md:grid-cols-4">
          {STEPS.map((step, i) => (
            <li key={step.title} className="rounded-xl border border-border bg-surface p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                <span className={`size-2.5 rounded-full ${step.dot}`} />
              </div>
              <h3 className="mt-6 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Committee */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">The committee</p>
            <h2 className="mt-2 font-serif text-3xl">Five frameworks that rarely agree</h2>
          </div>
          <Link href="/leaderboard" className="inline-flex items-center gap-1 text-sm">
            See their track records <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {AGENT_ROSTER.map((a) => (
            <SpotlightCard
              key={a.id}
              className="flex flex-col rounded-2xl p-5"
              spotlightColor="var(--foreground)"
              intensity={0.08}
              style={{ "--spotlight-card-surface": "var(--surface)", "--spotlight-card-border": "var(--border)", "--spotlight-card-shadow": "none" } as React.CSSProperties}
            >
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-surface-2 px-2.5 py-1 font-mono text-[10px] font-bold">
                <span className={`size-2 rounded-full ${a.dot}`} /> {a.short}
              </span>
              <h3 className="mt-4 text-base font-semibold">{a.name}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{a.framework}</p>
              <p className="mt-4 border-t border-border pt-3 text-xs italic text-muted-foreground">“{a.bias}”</p>
            </SpotlightCard>
          ))}
        </div>
      </section>

      {/* Trust */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid items-center gap-8 rounded-2xl border border-border bg-surface p-6 md:p-10 lg:grid-cols-2">
          <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Don&apos;t trust — verify</p>
          <h2 className="mt-2 font-serif text-3xl">Every claim on this site can be checked without us</h2>
          <p className="mt-4 max-w-3xl text-muted-foreground">
            Each decision page has a “Verify independently” button that recomputes every hash in your browser and reads the
            on-chain event straight from a public Monad RPC. If anything was edited after sealing, it fails.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              ["Data hash", "The exact market snapshot every analyst saw.", "bg-dot-yellow"],
              ["Prompt hash", "The exact versioned instructions each analyst followed.", "bg-dot-blue"],
              ["Reasoning hash", "Every vote, confidence score and sentence of reasoning.", "bg-dot-purple"],
              ["On-chain event", "Asset, decision, confidence and hashes, emitted by a contract that holds no funds.", "bg-dot-green"],
            ].map(([t, b, dot]) => (
              <li key={t} className="rounded-xl bg-surface-2 p-4">
                <p className="flex items-center gap-2 text-sm font-semibold">
                  <span className={`size-2 rounded-full ${dot}`} /> {t}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{b}</p>
              </li>
            ))}
          </ul>
          <Link href="/methodology#verify" className="mt-6 inline-flex items-center gap-1 text-sm font-medium">
            Read the methodology <ArrowRight className="size-4" />
          </Link>
          </div>
          <VaultScene />
        </div>
      </section>

      {/* Recent */}
      {recent.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <div className="mb-4 flex items-end justify-between">
            <h2 className="font-serif text-2xl">Recently sealed</h2>
            <Link href="/decisions" className="text-sm">
              View all →
            </Link>
          </div>
          <ul className="grid gap-4 md:grid-cols-3">
            {recent.map((d) => (
              <DecisionCard key={d.id} d={d} />
            ))}
          </ul>
        </section>
      )}

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-foreground p-8 text-background md:flex-row md:items-center">
          <div>
            <h2 className="font-serif text-2xl">Convene your first committee</h2>
            <p className="mt-1 text-sm opacity-70">Starter credits included. Results in under a minute.</p>
          </div>
          <Link href="/signup" className="inline-flex h-12 items-center gap-2 rounded-full bg-background px-6 text-sm font-semibold text-foreground">
            Create a free account <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
