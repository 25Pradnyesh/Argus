import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { ANALYSIS_COST_CENTS, SIGNUP_GRANT_CENTS, formatCents } from "@/lib/billing";
import { PageContainer, PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "Pricing",
  description: "How Argus credits work: starter credits, the cost of a committee run, and what's always free.",
};

/** A card that turns dark when picked. A radio group, so it needs no client JavaScript. */
function Plan({ name, defaultChecked, children }: { name: string; defaultChecked?: boolean; children: React.ReactNode }) {
  return (
    <div className="group relative flex flex-col items-start rounded-2xl border border-border bg-surface p-7 transition-colors hover:border-foreground/40 has-[:checked]:border-foreground has-[:checked]:bg-foreground has-[:checked]:text-background has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-foreground">
      <label className="absolute inset-0 cursor-pointer rounded-2xl">
        <input type="radio" name="plan" aria-label={name} defaultChecked={defaultChecked} className="sr-only" />
      </label>
      <p className="text-sm font-medium opacity-80">{name}</p>
      {children}
    </div>
  );
}

export default function PricingPage() {
  const runs = ANALYSIS_COST_CENTS > 0 ? Math.floor(SIGNUP_GRANT_CENTS / ANALYSIS_COST_CENTS) : null;
  return (
    <PageContainer className="space-y-10">
      <PageHeader
        title="Simple, usage-based credits"
        description="Argus is in public beta on Monad testnet. You pay only for committee runs — everything that makes decisions verifiable is free."
      />

      <fieldset className="grid gap-6 lg:grid-cols-3">
        <legend className="sr-only">Choose a plan</legend>
        <Plan name="Committee run">
          <p className="mt-3 font-mono text-4xl font-bold">
            {ANALYSIS_COST_CENTS > 0 ? formatCents(ANALYSIS_COST_CENTS) : "Free"}
            {ANALYSIS_COST_CENTS > 0 && <span className="text-base font-normal opacity-70"> / run</span>}
          </p>
          <ul className="mt-6 space-y-2 text-sm">
            {[
              "Fresh hashed market snapshot",
              "Five independent analysts, streamed live",
              "Weighted consensus with split & quorum flags",
              "Full audit trail saved to your history",
              "Automatic refund if no analyst responds",
            ].map((f) => (
              <li key={f} className="flex gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-success group-has-[:checked]:text-background" /> {f}
              </li>
            ))}
          </ul>
        </Plan>

        <Plan name="Starter credits" defaultChecked>
          <p className="mt-3 font-mono text-4xl font-bold">{formatCents(SIGNUP_GRANT_CENTS)}</p>
          <p className="mt-2 text-sm opacity-70">
            Granted on sign-up{runs !== null ? ` — enough for ${runs} committee runs` : ""}. No card required.
          </p>
          <Link href="/signup" className="relative mt-8 inline-flex h-10 items-center rounded-full press lg:mt-auto bg-foreground px-5 text-sm font-semibold text-background group-has-[:checked]:bg-background group-has-[:checked]:text-foreground">
            Create an account
          </Link>
        </Plan>

        <Plan name="Always free">
          <ul className="mt-4 space-y-2 text-sm">
            {[
              "Sealing via the Argus relayer (testnet)",
              "Public decision pages & ledger",
              "Independent in-browser verification",
              "Agent leaderboard & outcome scoring",
              "Public JSON API for sealed decisions",
            ].map((f) => (
              <li key={f} className="flex gap-2">
                <Check className="mt-0.5 size-4 shrink-0 text-success group-has-[:checked]:text-background" /> {f}
              </li>
            ))}
          </ul>
        </Plan>
      </fieldset>

      <section className="max-w-3xl space-y-4 text-sm text-muted-foreground">
        <h2 className="font-serif text-xl font-bold text-foreground">Questions</h2>
        <p>
          <strong className="text-foreground">Can I buy more credits?</strong>{" "}
          Self-serve purchases open after the testnet beta.
          Until then, reach out via the project&apos;s GitHub if you need more.
        </p>
        <p>
          <strong className="text-foreground">Do failed runs cost anything?</strong>{" "}
          No. If market data can&apos;t be fetched or no
          analyst produces a valid vote, the charge is refunded automatically and shows up in your credit activity.
        </p>
        <p>
          <strong className="text-foreground">Is this investment advice?</strong>{" "}
          No. Argus is a research tool. See the{" "}
          <Link href="/legal/disclaimer" className="text-brass hover:underline">
            risk disclaimer
          </Link>
          .
        </p>
      </section>
    </PageContainer>
  );
}
