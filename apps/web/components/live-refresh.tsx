"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const INTERVAL = 30_000;

export function LiveRefresh() {
  const router = useRouter();

  useEffect(() => {
    let lastRefresh = Date.now();
    let timeout: ReturnType<typeof setTimeout>;

    function schedule() {
      clearTimeout(timeout);
      if (document.visibilityState !== "visible") return;

      const now = Date.now();
      if (now - lastRefresh >= INTERVAL) {
        router.refresh();
        lastRefresh = now;
      }
      timeout = setTimeout(schedule, INTERVAL - (now - lastRefresh));
    }

    document.addEventListener("visibilitychange", schedule);
    schedule();
    return () => {
      clearTimeout(timeout);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [router]);

  return null;
}
