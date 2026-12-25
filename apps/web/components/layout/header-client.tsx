"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, Wallet, LogOut } from "lucide-react";
import { cn } from "@workspace/ui/lib/utils";
import { useWallet } from "@/hooks/use-wallet";
import { ThemeToggle } from "@/components/theme-toggle";
import { formatUsd, shortAddress } from "@/lib/format";
import { Logo } from "./logo";

export interface HeaderUser {
  email: string;
  creditsUsd: number;
  isAdmin: boolean;
}

const PUBLIC_NAV = [
  { href: "/decisions", label: "Decisions" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/methodology", label: "Methodology" },
  { href: "/pricing", label: "Pricing" },
];
const HOME = [
  { href: "/", label: "Overview" },
  { href: "/syndicate", label: "Workbench" },
];
const isActive = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

export function HeaderClient({ user }: { user: HeaderUser | null }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const { address, isConnecting, isWrongNetwork, connect, disconnect, switchNetwork } = useWallet();

  const nav = [...HOME, ...PUBLIC_NAV, ...(user ? [{ href: "/history", label: "History" }] : [])];

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => {});
    router.push("/login");
    router.refresh();
  }

  const walletControl = isWrongNetwork ? (
    <button
      type="button"
      onClick={switchNetwork}
      className="inline-flex h-7 items-center gap-1.5 whitespace-nowrap rounded-full border border-warning/40 bg-warning/10 px-3 font-mono text-xs text-warning"
    >
      Switch to Monad
    </button>
  ) : address ? (
    <button
      type="button"
      onClick={disconnect}
      title="Disconnect wallet"
      className="inline-flex h-7 items-center gap-1.5 whitespace-nowrap rounded-full border border-success/30 bg-success/10 px-3 font-mono text-xs text-success"
    >
      <span className="size-1.5 rounded-full bg-success" />
      {shortAddress(address)}
    </button>
  ) : (
    <button
      type="button"
      disabled={isConnecting}
      onClick={connect}
      className="inline-flex h-7 items-center gap-1.5 whitespace-nowrap rounded-full border border-border bg-surface px-3 font-mono text-xs transition-colors hover:border-brass/50 disabled:opacity-50"
    >
      <Wallet className="size-3.5" />
      {isConnecting ? "Connecting…" : "Connect wallet"}
    </button>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-12 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-4">
          <Logo />
          <nav className="hidden items-center gap-1 rounded-full border border-border bg-surface p-0.5 xl:flex" aria-label="Main">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
                className={cn(
                  "whitespace-nowrap rounded-full px-2.5 py-1 text-[13px] font-medium transition-colors",
                  isActive(pathname, item.href) ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-2 xl:flex">
          {user && walletControl}
          <ThemeToggle />
          {user ? (
            <>
              <Link
                href="/account"
                className="inline-flex h-7 items-center gap-2 rounded-full border border-border bg-surface px-3 font-mono text-xs transition-colors hover:border-brass/50"
                title={`${user.email} — account & credits`}
              >
                <span className="text-[10px] text-brass">CREDITS</span>
                <span className="tabular font-semibold">{formatUsd(user.creditsUsd)}</span>
              </Link>
              <button
                type="button"
                onClick={logout}
                className="inline-flex size-7 items-center justify-center rounded-full border border-border bg-surface text-muted-foreground transition-colors hover:text-foreground"
                aria-label="Log out"
                title="Log out"
              >
                <LogOut className="size-3.5" />
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="inline-flex h-7 items-center rounded-full border border-border bg-surface px-3 text-xs font-medium hover:bg-surface-2">
                Log in
              </Link>
              <Link href="/signup" className="inline-flex h-7 items-center rounded-full bg-foreground px-3 text-xs font-semibold text-background hover:bg-foreground/90">
                Get started
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-7 items-center justify-center rounded-full border border-border bg-surface"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="size-3.5" /> : <Menu className="size-3.5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border px-4 pb-4 xl:hidden">
          <nav className="flex flex-col py-2" aria-label="Mobile">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn("py-1.5 text-sm", isActive(pathname, item.href) ? "text-foreground" : "text-muted-foreground")}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-wrap items-center gap-2 border-t border-border pt-3">
            {user ? (
              <>
                {walletControl}
                <Link href="/account" onClick={() => setOpen(false)} className="inline-flex h-7 items-center rounded-full border border-border px-3 font-mono text-xs">
                  {formatUsd(user.creditsUsd)} credits
                </Link>
                <button type="button" onClick={logout} className="inline-flex h-7 items-center rounded-full border border-border px-3 text-xs">
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="inline-flex h-7 items-center rounded-full border border-border px-3 text-xs">Log in</Link>
                <Link href="/signup" className="inline-flex h-7 items-center rounded-full bg-foreground px-3 text-xs font-semibold text-background">Get started</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
