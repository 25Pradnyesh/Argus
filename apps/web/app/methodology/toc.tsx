"use client";

import { AlertCircle, ShieldCheck, Target } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const steps = [
  ["snapshot", "Market snapshot", 1],
  ["agents", "The analysts", 2],
  ["consensus", "Consensus", 3],
  ["integrity", "Hashes & sealing", 4],
] as const;

const topics = [
  ["verify", "Verify a decision", ShieldCheck],
  ["scoring", "Outcome scoring", Target],
  ["limits", "Limitations", AlertCircle],
] as const;

const scrollOffset = 88;

export function MethodologyToc() {
  const [active, setActive] = useState<string>("snapshot");
  const anchor = useRef<string | null>(null);

  useEffect(() => {
    const sections = [...steps, ...topics]
      .map(([id]) => document.getElementById(id))
      .filter((section) => section !== null)
      .reverse();
    let frame = 0;

    function update() {
      frame = 0;
      const y = window.scrollY;
      const maxY = document.documentElement.scrollHeight - window.innerHeight;
      const target = sections.find((section) => section.id === anchor.current);

      // Keep a clicked anchor selected when several sections share the same clamped position.
      if (target) {
        const landing = Math.min(Math.max(y + target.getBoundingClientRect().top - scrollOffset, 0), maxY);
        if (Math.abs(y - landing) <= 2) return;
        anchor.current = null;
      }

      const current = maxY > 0 && y >= maxY - 2
        ? sections[0]
        : sections.find((section) => section.getBoundingClientRect().top <= scrollOffset + 1);
      setActive(current?.id ?? "snapshot");
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    function syncHash() {
      const id = window.location.hash.slice(1);
      anchor.current = sections.some((section) => section.id === id) ? id : null;
      if (anchor.current) setActive(anchor.current);
      else scheduleUpdate();
    }

    syncHash();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", syncHash);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", syncHash);
    };
  }, []);

  return (
    <nav aria-label="On this page" className="grid grid-cols-2 gap-1.5 lg:block lg:rounded-2xl lg:border lg:border-border lg:bg-surface lg:p-3">
      <p className="hidden px-2.5 pt-1 pb-2 text-xs font-medium text-muted-foreground lg:block">On this page</p>
      {[steps, topics].map((group, index) => (
        <div key={group[0][0]} className={`contents lg:relative lg:grid lg:gap-0.5 ${index === 0
          ? "lg:before:absolute lg:before:inset-y-[18px] lg:before:left-[20.5px] lg:before:w-px lg:before:bg-border"
          : "max-lg:[&>a:last-child]:col-span-2 lg:mt-2.5 lg:pt-2.5 lg:before:absolute lg:before:inset-x-2.5 lg:before:top-0 lg:before:h-px lg:before:bg-border"}`}>
          {group.map(([id, label, Marker]) => {
            const current = active === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={current ? "location" : undefined}
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                  anchor.current = id;
                  setActive(id);
                }}
                className={`group relative inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border border-border px-2 text-xs leading-[18px] tracking-[-0.01em] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 motion-safe:transition-colors motion-safe:duration-150 motion-safe:[transition-timing-function:ease] lg:min-h-9 lg:gap-2.5 lg:rounded-[10px] lg:border-0 lg:px-2.5 lg:py-[7px] lg:text-[13px] ${current
                  ? "bg-black font-medium text-white dark:bg-white dark:text-black lg:bg-foreground/[0.06] lg:text-foreground dark:lg:bg-foreground/[0.06] dark:lg:text-foreground"
                  : "text-muted-foreground hover:bg-foreground/[0.04] hover:text-foreground"}`}
              >
                {typeof Marker === "number" ? (
                  <span aria-hidden="true" className={`grid shrink-0 place-items-center text-xs font-medium tabular-nums lg:size-[22px] lg:rounded-full lg:border ${current
                    ? "lg:border-transparent lg:bg-black lg:text-white dark:lg:bg-white dark:lg:text-black"
                    : "lg:border-border lg:bg-surface lg:group-hover:border-foreground/30 motion-safe:transition-colors motion-safe:duration-150 motion-safe:[transition-timing-function:ease]"}`}>
                    {Marker}
                  </span>
                ) : (
                  <span aria-hidden="true" className="grid shrink-0 place-items-center lg:size-[22px]">
                    <Marker size={15} strokeWidth={current ? 2 : 1.75} />
                  </span>
                )}
                {label}
              </a>
            );
          })}
        </div>
      ))}
    </nav>
  );
}
