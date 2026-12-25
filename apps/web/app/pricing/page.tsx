import type { Metadata } from "next";
import Link from "next/link";
import { Check, Plus } from "lucide-react";
import { ANALYSIS_COST_CENTS, SIGNUP_GRANT_CENTS, formatCents } from "@/lib/billing";
import { PageContainer, PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "Pricing",
  description: "How Argus credits work: starter credits, the cost of a committee run, and what's always free.",
};

const REPO_URL = "https://github.com/Shrysxs/Argus";

const QUESTIONS: { q: string; a: React.ReactNode }[] = [
  {
    q: "Can I buy more credits?",
    a: "Self-serve purchases open after the testnet beta. Until then, reach out via the project’s GitHub if you need more.",
  },
  {
    q: "Do failed runs cost anything?",
    a: "No. If market data can’t be fetched or no analyst produces a valid vote, the charge is refunded automatically and shows up in your credit activity.",
  },
  {
    q: "Is this investment advice?",
    a: (
      <>
        No. Argus is a research tool. See the{" "}
        <Link href="/legal/disclaimer" className="text-foreground underline underline-offset-4">
          risk disclaimer
        </Link>
        .
      </>
    ),
  },
];

/** A card that turns dark when picked. A radio group, so it needs no client JavaScript. */
function Plan({ name, defaultChecked, children }: { name: string; defaultChecked?: boolean; children: React.ReactNode }) {
  return (
    <div className="group relative flex flex-col items-start rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-foreground/40 has-[:checked]:border-foreground has-[:checked]:bg-foreground has-[:checked]:text-background has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-foreground">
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
    <PageContainer className="space-y-6">
      <PageHeader
        title="Simple, usage-based credits"
        description="Argus is in public beta on Monad testnet. You pay only for committee runs — everything that makes decisions verifiable is free."
      />

      <fieldset className="grid gap-4 lg:grid-cols-3">
        <legend className="sr-only">Choose a plan</legend>
        <Plan name="Committee run">
          <p className="mt-3 font-mono text-4xl font-bold">
            {ANALYSIS_COST_CENTS > 0 ? formatCents(ANALYSIS_COST_CENTS) : "Free"}
            {ANALYSIS_COST_CENTS > 0 && <span className="text-base font-normal opacity-70"> / run</span>}
          </p>
          <ul className="mt-4 space-y-2 text-sm">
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

      <section className="grid gap-8 pt-12 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
        <div>
          <h2 className="font-serif text-3xl sm:text-4xl">Good to know before you run</h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Something else on your mind?{" "}
            <a href={REPO_URL} target="_blank" rel="noreferrer" className="font-medium text-foreground underline underline-offset-4">
              Ask on GitHub
            </a>
          </p>
        </div>
        <div className="divide-y divide-border border-y border-border">
          {QUESTIONS.map(({ q, a }, i) => (
            <details key={q} name="pricing-questions" open={i === 0} className="faq group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium [&::-webkit-details-marker]:hidden">
                {q}
                <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-surface transition-colors group-open:border-foreground group-open:bg-foreground group-open:text-background">
                  <Plus className="size-4 transition-transform duration-200 ease-out group-open:rotate-45 motion-reduce:transition-none" />
                </span>
              </summary>
              <p className="max-w-[60ch] pb-6 pr-12 leading-relaxed text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </PageContainer>
  );
}
