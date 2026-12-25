import Link from "next/link";
import { VoteBadge } from "./vote-badge";
import type { DecisionRowData } from "./decision-row";
import { timeAgo } from "@/lib/format";

export function DecisionCard({ d }: { d: DecisionRowData }) {
  return (
    <li>
      <Link href={`/d/${d.id}`} className="block rounded-xl border border-border bg-surface p-4 transition-colors hover:border-foreground/30 hover:bg-surface-2">
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-mono text-base font-bold">{d.asset}</span>
          <span className="text-xs text-muted-foreground">{timeAgo(d.sealedAt ?? d.createdAt)}</span>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
          <VoteBadge vote={d.recommendation} />
          <span className="tabular font-mono">{d.confidence.toFixed(1)}%</span>
          {d.disagreement && d.recommendation !== "NONE" && <span className="text-warning">split</span>}
          {d.outcome && d.outcome.correct !== null && (
            <span className={d.outcome.correct ? "text-success" : "text-destructive"}>{d.outcome.correct ? "correct" : "wrong"}</span>
          )}
        </div>
      </Link>
    </li>
  );
}
