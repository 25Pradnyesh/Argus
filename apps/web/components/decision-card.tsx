import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { VoteBadge } from "./vote-badge";
import type { DecisionRowData } from "./decision-row";
import { timeAgo } from "@/lib/format";

export function DecisionCard({ d }: { d: DecisionRowData }) {
  return (
    <li>
      <Link href={`/d/${d.id}`} className="block rounded-lg border border-border bg-surface p-4 transition-transform hover:-translate-y-0.5">
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-mono text-base font-bold">{d.asset}</span>
          <span className="text-[11px] text-muted-foreground">{timeAgo(d.sealedAt ?? d.createdAt)}</span>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
          <VoteBadge vote={d.recommendation} />
          <span className="tabular font-mono">{d.confidence.toFixed(1)}%</span>
          {d.disagreement && d.recommendation !== "NONE" && <span className="text-warning">split</span>}
          {d.outcome && d.outcome.correct !== null && (
            <span className={d.outcome.correct ? "text-success" : "text-destructive"}>{d.outcome.correct ? "correct" : "wrong"}</span>
          )}
        </div>
        <p className="mt-3 flex items-center justify-end gap-1 border-t border-border pt-2 text-xs">
          Inspect <ArrowRight className="size-3" />
        </p>
      </Link>
    </li>
  );
}
