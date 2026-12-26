import { test, mock } from "node:test";
import assert from "node:assert/strict";
import type { DecisionPayload } from "@argus/shared-types";
import { BrowserMonadChainAdapter } from "./browser-monad";
import { MONAD_TESTNET_CHAIN_ID } from "./registry";

const HASH = `0x${"ab".repeat(32)}`;
const payload: DecisionPayload = {
  asset: "BTC",
  timestamp: 1_700_000_000_000,
  consensus: { recommendation: "BUY", confidence: 72.35, breakdown: { BUY: 1, SELL: 0, HOLD: 0 }, disagreement: false, agentVotes: [] },
  dataSnapshotHash: "11".repeat(32),
  promptVersionHash: "22".repeat(32),
  reasoningHash: "33".repeat(32),
};

function walletWith(receipt: unknown) {
  (globalThis as any).window = {
    ethereum: {
      request: async ({ method }: { method: string }) => {
        if (method === "eth_chainId") return `0x${MONAD_TESTNET_CHAIN_ID.toString(16)}`;
        if (method === "eth_accounts") return [`0x${"11".repeat(20)}`];
        if (method === "eth_sendTransaction") return HASH;
        return receipt;
      },
    },
  };
}

test("a slow confirmation still returns the hash, so the user never signs twice", async () => {
  walletWith(null);
  let now = 0;
  mock.method(Date, "now", () => (now += 60_000));
  mock.method(globalThis, "setTimeout", (fn: () => void) => queueMicrotask(fn));
  try {
    assert.deepEqual(await new BrowserMonadChainAdapter().recordDecision(payload), { txHash: HASH });
  } finally {
    mock.restoreAll();
  }
});

test("a reverted transaction still throws", async () => {
  walletWith({ status: "0x0" });
  await assert.rejects(new BrowserMonadChainAdapter().recordDecision(payload), /Transaction reverted/);
});
