"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { Spinner } from "@workspace/ui/components/spinner";

interface TradingViewChartProps {
  asset: string;
}

function getTradingViewSymbol(asset: string): string | null {
  const ticker = asset.trim().toUpperCase() || "BTC";
  return ticker === "USDT" ? null : `BINANCE:${ticker}USDT`;
}

type Widget = { remove?: () => void };
type TradingViewWindow = Window & {
  TradingView?: { widget?: new (options: Record<string, unknown>) => Widget };
};

export function TradingViewChart({ asset }: TradingViewChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "unavailable">("loading");

  const { resolvedTheme } = useTheme();
  const theme = resolvedTheme === "light" ? "light" : "dark";
  const symbol = getTradingViewSymbol(asset);
  const pair = symbol?.replace(/^BINANCE:/, "").replace(/USDT$/, "/USDT");
  const containerId = `tradingview_${useId().replace(/[^a-z0-9_-]/gi, "")}`;

  useEffect(() => {
    const container = containerRef.current;
    if (!symbol || !container) return;
    const tradingView = window as TradingViewWindow;
    let widget: Widget | undefined;
    let script: HTMLScriptElement | undefined;

    const createWidget = () => {
      const Widget = tradingView.TradingView?.widget;
      if (typeof Widget !== "function") {
        setStatus("unavailable");
        return;
      }

      try {
        widget = new Widget({
          autosize: true,
          symbol,
          interval: "D",
          timezone: "Etc/UTC",
          theme,
          style: "1",
          locale: "en",
          enable_publishing: false,
          allow_symbol_change: false,
          container_id: containerId,
          hide_side_toolbar: true,
          studies: ["RSI@tv-basicstudies", "MACD@tv-basicstudies"],
        });
        setStatus("ready");
      } catch {
        container.replaceChildren();
        setStatus("unavailable");
      }
    };

    if (tradingView.TradingView) {
      createWidget();
    } else {
      setStatus("loading");
      script = document.createElement("script");
      script.src = "https://s3.tradingview.com/tv.js";
      script.async = true;
      script.onload = createWidget;
      script.onerror = () => setStatus("unavailable");
      document.head.appendChild(script);
    }

    return () => {
      if (script) {
        script.onload = null;
        script.onerror = null;
        script.remove();
      }
      // On a page change React has already detached the chart, and remove() would throw.
      if (container.isConnected) widget?.remove?.();
      container.replaceChildren();
    };
  }, [symbol, containerId, theme]);

  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-md border border-border bg-surface">
      <div className="flex items-center justify-between px-3 py-2">
        <div className="flex items-center gap-2">
          <span className="font-ticker text-xs font-semibold tracking-[-0.01em]">{pair ?? "USDT"}</span>
          <span className="font-mono text-xs text-muted-foreground">Daily · Binance via TradingView</span>
        </div>
        <span className="hidden font-mono text-xs text-muted-foreground sm:inline">Chart for context — agents use the snapshot data</span>
      </div>
      <div className="relative min-h-[280px] flex-1">
        <div id={containerId} ref={containerRef} className="absolute inset-0" />
        {(!symbol || status !== "ready") && (
          <div className="absolute inset-0 flex items-center justify-center gap-2 text-xs text-muted-foreground">
            {!symbol || status === "unavailable" ? "Chart unavailable" : <><Spinner /> Loading chart…</>}
          </div>
        )}
      </div>
    </div>
  );
}
