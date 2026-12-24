import Link from "next/link";
import { MONAD_TESTNET_EXPLORER_URL } from "@argus/chain-adapters/browser";
import { publicChainConfig } from "@/lib/chain-public";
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
    body: "Live price, ~210 days of history, technical indicators and sentiment are captured once, then given a digital fingerprint (SHA-256 hash) so any later edit shows.",
  },
  {
    title: "Deliberate",
    body: "Five analysts with distinct, versioned frameworks vote independently on the same snapshot — no shared context, no groupthink.",
  },
  {
    title: "Consensus",
    body: "Votes are combined by a deterministic, published formula. Splits and missing analysts are flagged, never hidden.",
  },
  {
    title: "Seal",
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
  const chain = publicChainConfig();

  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 md:pt-16">
        <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs text-muted-foreground">
          <span className="size-2 rounded-full bg-success" /> Live on Monad testnet
        </p>
        <div className="mt-6 grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-10">
          <h1 className="rise-in font-serif text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
            An AI investment committee you can audit.
          </h1>
          <div>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Five independent analysts debate every crypto asset. Their votes, reasoning and the exact data they saw are hashed and
              sealed on-chain — and every analyst’s track record is scored in public.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/signup" className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-6 sm:w-auto text-sm font-semibold text-background hover:bg-foreground/90">
                Start analyzing <ArrowRight className="size-4" />
              </Link>
              <Link href="/decisions" className="inline-flex h-12 w-full items-center justify-center rounded-full border border-border bg-surface px-6 text-sm hover:bg-surface-2 sm:w-auto">
                Browse sealed decisions
              </Link>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">Free starter credits · No card required · Not financial advice</p>
          </div>
        </div>

        <div className="relative mt-8">
          <OfficeScene />
          {featured && (
            <Link href={`/d/${featured.id}`} className="mt-2 block w-full rounded-xl border border-border bg-surface p-4 hover:border-foreground/30 sm:absolute sm:bottom-6 sm:left-6 sm:w-64">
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
            ? (["Decisions sealed", stats.sealedDecisions] as const)
            : (["Decision record", failed ? "Unavailable" : "Open ledger"] as const),
          stats && stats.assetsCovered > 0
            ? (["Crypto assets covered", stats.assetsCovered] as const)
            : (["Crypto assets supported", "100+"] as const),
          ["Independent analysts", AGENT_ROSTER.length] as const,
          ["Inputs hashed", "100%"] as const,
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl border border-border bg-surface p-5">
            <dt className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
              {label}
            </dt>
            <dd className="mt-2 font-mono text-2xl font-bold sm:text-3xl">
              {value.toLocaleString("en-US")}
            </dd>
          </div>
        ))}
      </dl>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">How it works</p>
        <h2 className="mt-2 max-w-3xl font-serif text-3xl">From raw market data to a decision anyone can re-check</h2>
        <ol className="mt-10 grid gap-4 md:grid-cols-4">
          {STEPS.map((step, i) => (
            <li key={step.title} className="rounded-xl border border-border bg-surface p-6">
              <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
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
          <Link href="/leaderboard" className="inline-flex min-h-6 items-center gap-1 text-sm hover:underline">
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
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-surface-2 px-2.5 py-1 font-mono text-[11px] font-bold">
                <span className={`size-2 rounded-full ${a.dot}`} /> {a.short}
              </span>
              <h3 className="mt-4 text-base font-semibold">{a.name}</h3>
              <p className="mb-4 mt-1 text-xs text-muted-foreground">{a.framework}</p>
              <p className="mt-auto min-h-11 border-t border-border pt-3 text-xs italic text-muted-foreground">“{a.bias}”</p>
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
              ["Data hash", "The exact market snapshot every analyst saw."],
              ["Prompt hash", "The exact versioned instructions each analyst followed."],
              ["Reasoning hash", "Every vote, confidence score and sentence of reasoning."],
              ["On-chain event", "Asset, decision, confidence and hashes, emitted by a contract that holds no funds."],
            ].map(([t, b]) => (
              <li key={t} className="rounded-xl bg-surface-2 p-4">
                <p className="text-sm font-semibold">{t}</p>
                <p className="mt-1 text-sm text-muted-foreground">{b}</p>
              </li>
            ))}
          </ul>
          <dl className="mt-6 space-y-2 text-sm">
            <div>
              <dt className="font-semibold">Registry contract</dt>
              <dd>
                <a href={`${MONAD_TESTNET_EXPLORER_URL}/address/${chain.registryAddress}`} target="_blank" rel="noreferrer" className="break-all font-mono text-xs underline">
                  {chain.registryAddress}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold">Public RPC</dt>
              <dd className="break-all font-mono text-xs">{chain.rpcUrl}</dd>
            </div>
          </dl>
          <p className="mt-3 text-xs text-muted-foreground">Records are on Monad testnet: no real funds, and a test network can be reset.</p>
          <a href="https://github.com/Shrysxs/Argus" target="_blank" rel="noreferrer" className="mr-6 mt-6 inline-flex min-h-6 items-center text-sm font-medium hover:underline">
            Source code
          </a>
          <Link href="/methodology#verify" className="mt-6 inline-flex min-h-6 items-center gap-1 text-sm font-medium hover:underline">
            Read the methodology <ArrowRight className="size-4" />
          </Link>
          </div>
          <VaultScene />
        </div>
      </section>

      {/* Recent */}
      {recent.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="mb-4 flex items-end justify-between">
            <h2 className="font-serif text-3xl">Recently sealed</h2>
            <Link href="/decisions" className="inline-flex min-h-6 items-center gap-1 text-sm hover:underline">
              View all <ArrowRight className="size-4" />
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
          <Link href="/signup" className="inline-flex h-12 items-center gap-2 rounded-full bg-background px-6 text-sm font-semibold text-foreground hover:bg-background/90">
            Create a free account <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
