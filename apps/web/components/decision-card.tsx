import Link from "next/link";
import { VoteBadge } from "./vote-badge";
import type { DecisionRowData } from "./decision-row";
import { formatDateTime, timeAgo } from "@/lib/format";
import { AssetIcon, getAssetName } from "./asset-icon";

export function DecisionCard({ d }: { d: DecisionRowData }) {
  const when = d.sealedAt ?? d.createdAt;
  const name = getAssetName(d.asset);
  const split = d.disagreement && d.recommendation !== "NONE";
  const correct = d.outcome?.correct;

  return (
    <li>
      <Link href={`/d/${d.id}`} className="block h-full rounded-xl border border-border bg-surface p-4 transition-colors hover:border-foreground/30 hover:bg-surface-2">
        <div className="flex items-start gap-3">
          <AssetIcon symbol={d.asset} size={48} />
          <div className="min-w-0 flex-1 self-center">
          <p className="truncate font-ticker text-base font-semibold tracking-[-0.01em]">{d.asset}</p>
            {name && <p className="truncate text-sm text-muted-foreground" title={name}>{name}</p>}
          </div>
          <span className="text-right text-xs text-muted-foreground" title={formatDateTime(when)}>{timeAgo(when)}</span>
        </div>
        <div className="mt-4 flex items-center justify-between gap-3">
          <VoteBadge vote={d.recommendation} />
          <span className="text-right text-xs text-muted-foreground">
            Confidence <span className="tabular font-mono font-semibold text-foreground">{d.confidence.toFixed(1)}%</span>
          </span>
        </div>
        <div aria-hidden="true" className="mt-2 h-1 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-foreground/60" style={{ width: `${Math.max(0, Math.min(100, d.confidence))}%` }} />
        </div>
        {(split || correct != null) && (
          <div className="mt-2 flex flex-wrap gap-x-2 text-xs">
            {split && <span className="text-warning">Split</span>}
            {correct != null && (
              <span className={correct ? "text-success" : "text-destructive"}>{correct ? "Correct" : "Wrong"}</span>
            )}
          </div>
        )}
      </Link>
    </li>
  );
}
