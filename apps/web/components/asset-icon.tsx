import Image from "next/image";
import { STATIC_COINS_LIST } from "@argus/data-layer/coins";
import { cn } from "@workspace/ui/lib/utils";

const artwork = new Set(["btc", "eth", "mon", "sol"]);

export function getAssetName(symbol: string) {
  const ticker = symbol.trim().toUpperCase();
  return STATIC_COINS_LIST.find((coin) => coin.symbol === ticker)?.name;
}

export function AssetIcon({ symbol, size, className }: { symbol: string; size: number; className?: string }) {
  const ticker = symbol.trim().toLowerCase();

  if (artwork.has(ticker)) {
    return (
      <Image src={`/chains/${ticker}.webp`} alt="" width={size} height={size} className={cn("shrink-0 rounded-[25%] dark:ring-1 dark:ring-white/15", className)} />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={cn("inline-grid shrink-0 place-items-center rounded-[25%] border border-border bg-muted font-ticker font-semibold tracking-[-0.01em] text-muted-foreground", className)}
      style={{ width: size, height: size, fontSize: size * 0.375 }}
    >
      {ticker.slice(0, 2).toUpperCase()}
    </span>
  );
}
