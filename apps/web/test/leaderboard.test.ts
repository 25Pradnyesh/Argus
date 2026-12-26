import assert from "node:assert/strict";
import { test } from "node:test";
import { summarizeTrackRecord } from "@argus/consensus";
import { rankLeaderboardRows, type LeaderboardRow } from "../lib/leaderboard";

test("ranks scored analysts by reputation and keeps unscored analysts in roster order", () => {
  const unscored: LeaderboardRow[] = [
    { agentId: "onchain-sleuth", record: null, abstentions: 1, recent: [] },
    { agentId: "macro-analyst", record: null, abstentions: 0, recent: [] },
  ];
  const ids = (rows: LeaderboardRow[]) => rankLeaderboardRows(rows).map(({ agentId }) => agentId);

  assert.deepEqual(ids(unscored), ["value-hunter", "momentum-trader", "macro-analyst", "onchain-sleuth", "risk-guardian"]);
  assert.deepEqual(ids([
    ...unscored,
    { agentId: "momentum-trader", record: summarizeTrackRecord([{ confidence: 80, correct: false, ageInDays: 0 }]), abstentions: 0, recent: [false] },
    { agentId: "risk-guardian", record: summarizeTrackRecord([{ confidence: 80, correct: true, ageInDays: 0 }]), abstentions: 0, recent: [true] },
  ]), ["risk-guardian", "momentum-trader", "value-hunter", "macro-analyst", "onchain-sleuth"]);
});
