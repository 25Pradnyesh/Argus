"use client";

import { useState, useRef, useEffect, useLayoutEffect, useMemo, useId, type KeyboardEvent } from "react";
import { Check } from "lucide-react";
import { STATIC_COINS_LIST, type CoinInfo } from "@argus/data-layer/coins";
import { AssetIcon } from "./asset-icon";

interface AssetSelectorProps {
  value: string;
  onChange: (assetSymbol: string) => void;
  disabled?: boolean;
}

export function AssetSelector({ value, onChange, disabled }: AssetSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const listboxId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useLayoutEffect(() => {
    if (isOpen) searchInputRef.current?.focus();
  }, [isOpen]);

  function close() {
    setIsOpen(false);
    setSearch("");
    setActiveIndex(-1);
  }

  // Click outside listener
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        close();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filtered coins (top 100 assets)
  const filteredCoins = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return STATIC_COINS_LIST;
    return STATIC_COINS_LIST.filter(
      (coin) =>
        coin.symbol.toLowerCase().includes(q) ||
        coin.name.toLowerCase().includes(q) ||
        coin.id.toLowerCase().includes(q)
    );
  }, [search]);

  const activeCoin = filteredCoins[activeIndex];
  const activeId = isOpen && activeCoin ? `${listboxId}-${activeCoin.id}` : undefined;

  useLayoutEffect(() => {
    if (activeId) document.getElementById(activeId)?.scrollIntoView({ block: "nearest" });
  }, [activeId]);

  // Currently selected coin info
  const selectedCoin = useMemo(() => {
    const q = value.trim().toUpperCase();
    return (
      STATIC_COINS_LIST.find((c) => c.symbol === q || c.id.toUpperCase() === q) || {
        id: value.toLowerCase(),
        symbol: value.toUpperCase(),
        name: value.toUpperCase(),
      }
    );
  }, [value]);

  function handleSelect(coin: CoinInfo) {
    triggerRef.current?.focus();
    close();
    onChange(coin.symbol);
  }

  function handleSearchKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.nativeEvent.isComposing || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const lastIndex = filteredCoins.length - 1;
    switch (e.key) {
      case "ArrowDown":
        setActiveIndex(Math.min(activeIndex + 1, lastIndex));
        break;
      case "ArrowUp":
        setActiveIndex(activeIndex < 0 ? lastIndex : Math.max(activeIndex - 1, 0));
        break;
      case "Enter": {
        const coin = activeCoin ?? filteredCoins[0];
        if (coin) handleSelect(coin);
        break;
      }
      default:
        return;
    }
    e.preventDefault();
  }

  return (
    <div
      ref={containerRef}
      className="relative inline-block w-full sm:w-64"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
      onKeyDown={(e) => {
        if (isOpen && e.key === "Escape" && !e.nativeEvent.isComposing) {
          e.preventDefault();
          e.stopPropagation();
          triggerRef.current?.focus();
          close();
        }
      }}
    >
      {/* Trigger Button */}
      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-haspopup="listbox"
        // Safari does not focus buttons on click: the blur would close the picker and this click reopen it.
        onMouseDown={(e) => isOpen && e.preventDefault()}
        onClick={() => isOpen ? close() : setIsOpen(true)}
        className="flex h-9 w-full items-center justify-between rounded-sm border border-border bg-surface px-3 py-1 text-xs text-foreground transition-colors hover:border-brass/50 focus:border-brass/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-brass disabled:cursor-not-allowed disabled:opacity-50"
      >
        <div className="flex items-center gap-2 truncate">
          <AssetIcon symbol={selectedCoin.symbol} size={24} />
          <span className="shrink-0 font-ticker font-semibold tracking-[-0.01em] text-foreground">{selectedCoin.symbol}</span>
          <span className="truncate text-muted-foreground font-sans text-xs">({selectedCoin.name})</span>
        </div>

        {/* Chevron icon */}
        <svg
          aria-hidden="true"
          className={`ml-2 size-3.5 shrink-0 text-muted-foreground ${
            isOpen ? "rotate-180 text-brass" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Popover Dropdown */}
      <div hidden={!isOpen} className="absolute right-0 top-full z-50 mt-1 w-full min-w-[260px] rounded-sm border border-border bg-background p-2 shadow-2xl">
        {/* Search Box */}
        <div className="relative mb-2">
          <svg
            aria-hidden="true"
            className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            ref={searchInputRef}
            type="text"
            role="combobox"
            aria-label="Search assets"
            aria-expanded={isOpen}
            aria-controls={listboxId}
            aria-autocomplete="list"
            aria-activedescendant={activeId}
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Type ticker or name (e.g. DOGE, LINK)…"
            className="w-full rounded-sm border border-border bg-surface py-1.5 pl-8 pr-3 text-xs text-foreground placeholder:font-ticker placeholder:font-semibold placeholder:tracking-[-0.01em] placeholder:text-muted-foreground focus:border-brass focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
            onKeyDown={handleSearchKeyDown}
          />
        </div>

        {/* List of Coins */}
        <div id={listboxId} role="listbox" aria-label="Supported assets" className="max-h-60 overflow-y-auto pr-1">
          {isOpen && filteredCoins.map((coin) => {
            const isSelected = selectedCoin.id === coin.id;
            const isActive = activeCoin === coin;
            return (
              <div
                key={coin.id}
                id={`${listboxId}-${coin.id}`}
                role="option"
                aria-selected={activeCoin ? isActive : isSelected}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => handleSelect(coin)}
                className={`flex w-full cursor-pointer items-center justify-between rounded-sm px-2.5 py-1.5 text-left text-xs transition-colors ${
                  isSelected
                    ? "bg-surface-2 font-semibold text-foreground"
                    : "text-foreground/80 hover:bg-muted hover:text-foreground"
                } ${isActive ? "ring-2 ring-inset ring-brass" : ""}`}
              >
                <div className="flex items-center gap-2 truncate">
                  <AssetIcon symbol={coin.symbol} size={24} />
                  <span className="shrink-0 font-ticker font-semibold tracking-[-0.01em] text-foreground">{coin.symbol}</span>
                  <span className="truncate text-muted-foreground text-xs font-sans">{coin.name}</span>
                </div>

                {isSelected && <Check aria-hidden="true" className="size-3.5 shrink-0 text-brass" />}
              </div>
            );
          })}
        </div>
        {filteredCoins.length === 0 && (
          <div role="status" className="py-4 text-center text-xs font-mono text-muted-foreground/80">
            No supported assets match &quot;{search}&quot;
          </div>
        )}
      </div>
    </div>
  );
}
