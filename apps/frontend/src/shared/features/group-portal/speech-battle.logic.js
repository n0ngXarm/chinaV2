export const SPEECH_PASS_SCORE = 70;
export const SPEECH_MAX_ATTEMPTS = 2;

export const SPEECH_PHASE = Object.freeze({
  COMPLETE: "complete",
  DEMO: "demo",
  FEEDBACK: "feedback",
  INTRO: "intro",
  LISTENING: "listening",
  READY: "ready",
});

export function normalizeSpeechText(value) {
  return String(value ?? "")
    .normalize("NFKC")
    .toLocaleLowerCase("zh-CN")
    .replace(/[\p{P}\p{S}\p{Z}\s]/gu, "");
}

export function unicodeLevenshtein(left, right) {
  const source = Array.from(normalizeSpeechText(left));
  const target = Array.from(normalizeSpeechText(right));
  if (!source.length) return target.length;
  if (!target.length) return source.length;

  let previous = Array.from({ length: target.length + 1 }, (_, index) => index);
  for (let sourceIndex = 0; sourceIndex < source.length; sourceIndex += 1) {
    const current = [sourceIndex + 1];
    for (let targetIndex = 0; targetIndex < target.length; targetIndex += 1) {
      const substitutionCost = source[sourceIndex] === target[targetIndex] ? 0 : 1;
      current[targetIndex + 1] = Math.min(
        current[targetIndex] + 1,
        previous[targetIndex + 1] + 1,
        previous[targetIndex] + substitutionCost,
      );
    }
    previous = current;
  }
  return previous[target.length];
}

export function speechSimilarityScore(spoken, target) {
  const normalizedSpoken = normalizeSpeechText(spoken);
  const normalizedTarget = normalizeSpeechText(target);
  const longestLength = Math.max(
    Array.from(normalizedSpoken).length,
    Array.from(normalizedTarget).length,
  );
  if (!longestLength || !normalizedTarget) return 0;
  const distance = unicodeLevenshtein(normalizedSpoken, normalizedTarget);
  return Math.max(0, Math.min(100, Math.round((1 - distance / longestLength) * 100)));
}

export function createSpeechChallenges(dialogues, limit = 3) {
  const lines = Array.isArray(dialogues) ? dialogues : [];
  const challenges = [];
  for (let index = 0; index + 1 < lines.length && challenges.length < limit; index += 2) {
    challenges.push({
      id: `${lines[index].id || index}-${lines[index + 1].id || index + 1}`,
      prompt: lines[index],
      target: lines[index + 1],
    });
  }
  return challenges;
}

export function createSpeechBattleState(challengeCount = 0) {
  return {
    attempts: 0,
    challengeCount,
    demoComplete: false,
    error: "",
    passed: false,
    phase: SPEECH_PHASE.INTRO,
    roundIndex: 0,
    score: null,
    transcript: "",
  };
}

export function speechBattleReducer(state, action) {
  switch (action.type) {
    case "RESET":
      return createSpeechBattleState(action.challengeCount);
    case "START":
      return { ...createSpeechBattleState(state.challengeCount), phase: SPEECH_PHASE.READY };
    case "LISTEN":
      if (state.phase !== SPEECH_PHASE.READY) return state;
      return { ...state, error: "", phase: SPEECH_PHASE.LISTENING, transcript: "" };
    case "RESULT": {
      const attempts = Math.min(SPEECH_MAX_ATTEMPTS, state.attempts + 1);
      const score = Math.max(0, Math.min(100, Math.round(Number(action.score) || 0)));
      return {
        ...state,
        attempts,
        error: "",
        passed: score >= SPEECH_PASS_SCORE,
        phase: SPEECH_PHASE.FEEDBACK,
        score,
        transcript: action.transcript || "",
      };
    }
    case "LISTEN_ERROR":
      return { ...state, error: action.error || "recognition", phase: SPEECH_PHASE.READY };
    case "RETRY":
      if (state.passed || state.attempts >= SPEECH_MAX_ATTEMPTS) return state;
      return { ...state, error: "", phase: SPEECH_PHASE.READY, score: null, transcript: "" };
    case "NEXT": {
      if (!state.passed && state.attempts < SPEECH_MAX_ATTEMPTS) return state;
      const nextRound = state.roundIndex + 1;
      if (nextRound >= state.challengeCount) {
        return { ...state, phase: SPEECH_PHASE.COMPLETE };
      }
      return {
        ...state,
        attempts: 0,
        error: "",
        passed: false,
        phase: SPEECH_PHASE.READY,
        roundIndex: nextRound,
        score: null,
        transcript: "",
      };
    }
    case "DEMO_START":
      return {
        ...createSpeechBattleState(state.challengeCount),
        demoComplete: false,
        phase: SPEECH_PHASE.DEMO,
      };
    case "DEMO_COMPLETE":
      if (state.phase !== SPEECH_PHASE.DEMO) return state;
      return { ...state, demoComplete: true };
    case "INTRO":
      return createSpeechBattleState(state.challengeCount);
    default:
      return state;
  }
}
