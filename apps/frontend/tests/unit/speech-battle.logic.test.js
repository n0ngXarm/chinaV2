import assert from "node:assert/strict";
import { test } from "node:test";

import {
  SPEECH_MAX_ATTEMPTS,
  SPEECH_PHASE,
  createSpeechBattleState,
  createSpeechChallenges,
  normalizeSpeechText,
  speechBattleReducer,
  speechSimilarityScore,
} from "../../src/shared/features/group-portal/speech-battle.logic.js";

/*
Test cases:
1. Scoring handles exact text, punctuation, empty input, reversed text, and duplicates.
2. Challenge creation pairs dialogue lines safely and respects its limit.
3. The reducer enforces legal phases, two attempts, pass/advance, and completion.
4. Demo mode never records a transcript or numeric pronunciation score.
5. Reset/error/unknown actions remain deterministic.
*/

test("speech similarity is normalized, bounded, and deterministic", () => {
  assert.equal(normalizeSpeechText(" 你好，世界！ "), "你好世界");
  assert.equal(speechSimilarityScore("你好", "你好"), 100);
  assert.equal(speechSimilarityScore("你，好！", "你好"), 100);
  assert.equal(speechSimilarityScore("", "你好"), 0);
  assert.equal(speechSimilarityScore("好你", "你好"), 0);
  assert.equal(speechSimilarityScore("你好你好", "你好"), 50);

  for (const [spoken, target] of [
    ["你好你好你好", "你好"],
    ["任何文字", ""],
    [null, "你好"],
    ["你好", undefined],
  ]) {
    const score = speechSimilarityScore(spoken, target);
    assert.ok(score >= 0 && score <= 100, `${spoken} / ${target}: ${score}`);
  }
});

test("challenge creation pairs dialogue lines and caps output", () => {
  const dialogues = Array.from({ length: 7 }, (_, index) => ({
    id: index + 1,
    hanzi: `line-${index + 1}`,
  }));

  const challenges = createSpeechChallenges(dialogues);
  assert.equal(challenges.length, 3);
  assert.equal(challenges[0].prompt.hanzi, "line-1");
  assert.equal(challenges[0].target.hanzi, "line-2");
  assert.equal(challenges[2].target.hanzi, "line-6");
  assert.deepEqual(createSpeechChallenges(null), []);
  assert.equal(createSpeechChallenges(dialogues, 1).length, 1);
});

test("practice state moves through listening, attempts, retry, next, and complete", () => {
  let state = createSpeechBattleState(2);
  assert.equal(state.phase, SPEECH_PHASE.INTRO);
  assert.equal(state.score, null);

  state = speechBattleReducer(state, { type: "START" });
  assert.equal(state.phase, SPEECH_PHASE.READY);
  state = speechBattleReducer(state, { type: "LISTEN" });
  assert.equal(state.phase, SPEECH_PHASE.LISTENING);
  state = speechBattleReducer(state, { type: "RESULT", score: 20, transcript: "错误" });
  assert.equal(state.phase, SPEECH_PHASE.FEEDBACK);
  assert.equal(state.attempts, 1);
  assert.equal(state.passed, false);

  state = speechBattleReducer(state, { type: "RETRY" });
  assert.equal(state.phase, SPEECH_PHASE.READY);
  state = speechBattleReducer(state, { type: "LISTEN" });
  state = speechBattleReducer(state, { type: "RESULT", score: 69.6, transcript: "接近" });
  assert.equal(state.attempts, SPEECH_MAX_ATTEMPTS);
  assert.equal(state.score, 70);
  assert.equal(state.passed, true);

  state = speechBattleReducer(state, { type: "NEXT" });
  assert.equal(state.roundIndex, 1);
  assert.equal(state.attempts, 0);
  state = speechBattleReducer(state, { type: "RESULT", score: 999, transcript: "正确" });
  assert.equal(state.score, 100);
  state = speechBattleReducer(state, { type: "NEXT" });
  assert.equal(state.phase, SPEECH_PHASE.COMPLETE);
});

test("attempt count is capped and a failed result cannot advance early", () => {
  let state = {
    ...createSpeechBattleState(2),
    phase: SPEECH_PHASE.FEEDBACK,
    attempts: 1,
  };
  const blocked = speechBattleReducer(state, { type: "NEXT" });
  assert.equal(blocked, state);

  state = speechBattleReducer(state, { type: "RESULT", score: -50 });
  assert.equal(state.attempts, SPEECH_MAX_ATTEMPTS);
  assert.equal(state.score, 0);
  state = speechBattleReducer(state, { type: "RESULT", score: 10 });
  assert.equal(state.attempts, SPEECH_MAX_ATTEMPTS);
});

test("demo mode completes without creating a score, transcript, or attempt", () => {
  let state = speechBattleReducer(createSpeechBattleState(3), { type: "DEMO_START" });
  assert.equal(state.phase, SPEECH_PHASE.DEMO);
  assert.equal(state.score, null);
  assert.equal(state.transcript, "");
  assert.equal(state.attempts, 0);

  state = speechBattleReducer(state, { type: "DEMO_COMPLETE" });
  assert.equal(state.demoComplete, true);
  assert.equal(state.score, null);
  assert.equal(state.transcript, "");
  assert.equal(state.attempts, 0);
});

test("invalid transitions, errors, reset, and unknown actions remain safe", () => {
  const intro = createSpeechBattleState(1);
  assert.equal(speechBattleReducer(intro, { type: "LISTEN" }), intro);
  assert.equal(speechBattleReducer(intro, { type: "UNKNOWN" }), intro);

  const error = speechBattleReducer(
    { ...intro, phase: SPEECH_PHASE.LISTENING },
    { type: "LISTEN_ERROR", error: "noSpeech" },
  );
  assert.equal(error.phase, SPEECH_PHASE.READY);
  assert.equal(error.error, "noSpeech");

  assert.deepEqual(
    speechBattleReducer(error, { type: "RESET", challengeCount: 4 }),
    createSpeechBattleState(4),
  );
});
