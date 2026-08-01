import { GROUP3_VOICE_PROFILES } from "./data/voices.js";

let activeVoiceAudio = null;
let activeVoiceUtterance = null;
let activeVoicePlayback = null;
let voiceSession = 0;

function createPlayback(session) {
  let resolveCompletion;
  const completion = new Promise((resolve) => {
    resolveCompletion = resolve;
  });
  const playback = {
    audio: null,
    completion,
    done: false,
    session,
    settle(status, error = null) {
      if (playback.done) return;
      playback.done = true;
      if (activeVoicePlayback === playback) activeVoicePlayback = null;
      resolveCompletion({ error, status });
    },
    timeoutId: null,
    utterance: null,
  };
  playback.cancel = () => {
    if (activeVoicePlayback === playback && playback.session === voiceSession) stopChineseVoice();
  };
  return playback;
}

function clearPlaybackMedia(playback) {
  if (!playback) return;
  window.clearTimeout(playback.timeoutId);
  playback.timeoutId = null;
  if (playback.audio) {
    const audio = playback.audio;
    playback.audio = null;
    if (activeVoiceAudio === audio) activeVoiceAudio = null;
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
  }
  if (playback.utterance) {
    const utterance = playback.utterance;
    playback.utterance = null;
    if (activeVoiceUtterance === utterance) activeVoiceUtterance = null;
    utterance.onend = null;
    utterance.onerror = null;
  }
}

function finishPlayback(playback, status, error = null) {
  if (!playback || playback.done) return;
  if (playback.utterance) window.speechSynthesis?.cancel();
  clearPlaybackMedia(playback);
  playback.settle(status, error);
}

export function stopChineseVoice() {
  voiceSession += 1;
  const playback = activeVoicePlayback;
  activeVoicePlayback = null;
  clearPlaybackMedia(playback);
  playback?.settle("cancelled");
  activeVoiceAudio = null;
  activeVoiceUtterance = null;
  window.speechSynthesis?.cancel();
}

export function speakWithDeviceVoice(text, profileId, {
  maxDurationMs = 14000,
  playback = null,
  rate = 1,
} = {}) {
  const controller = playback || createPlayback(voiceSession);
  if (!playback) activeVoicePlayback = controller;
  if (!window.speechSynthesis || typeof SpeechSynthesisUtterance === "undefined") {
    finishPlayback(controller, "unavailable");
    return controller;
  }
  const profile = GROUP3_VOICE_PROFILES[profileId] || GROUP3_VOICE_PROFILES.wang;
  const voices = window.speechSynthesis.getVoices();
  const chineseVoices = voices.filter((voice) => /^zh[-_]/i.test(voice.lang));
  const hintedVoice = chineseVoices.find((voice) => profile.browserHints.some((hint) => voice.name.toLowerCase().includes(hint)));
  const profileIndex = Object.keys(GROUP3_VOICE_PROFILES).indexOf(profileId);
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "zh-CN";
  utterance.voice = hintedVoice || chineseVoices[Math.max(0, profileIndex) % Math.max(1, chineseVoices.length)] || null;
  utterance.rate = Math.max(0.5, Math.min(2, profile.fallbackRate * rate));
  utterance.pitch = profile.fallbackPitch;
  utterance.onend = () => {
    if (controller.session === voiceSession) finishPlayback(controller, "ended");
  };
  utterance.onerror = (event) => {
    if (controller.session === voiceSession) finishPlayback(controller, "unavailable", event.error || null);
  };
  controller.utterance = utterance;
  activeVoiceUtterance = utterance;
  controller.timeoutId = window.setTimeout(() => {
    if (controller.session === voiceSession) finishPlayback(controller, "timeout");
  }, maxDurationMs);
  try {
    window.speechSynthesis.speak(utterance);
  } catch (error) {
    finishPlayback(controller, error?.name === "NotAllowedError" ? "blocked" : "unavailable", error);
  }
  return controller;
}

export function speakChinese(text, {
  audioSrc = "",
  maxDurationMs = 14000,
  profileId = "wang",
  rate = 1,
} = {}) {
  stopChineseVoice();
  const session = voiceSession;
  const playback = createPlayback(session);
  activeVoicePlayback = playback;
  if (!audioSrc || typeof Audio === "undefined") {
    return speakWithDeviceVoice(text, profileId, { maxDurationMs, playback, rate });
  }

  const audio = new Audio(audioSrc);
  let fallbackStarted = false;
  const fallback = (error = null) => {
    if (fallbackStarted || activeVoiceAudio !== audio || session !== voiceSession) return;
    fallbackStarted = true;
    window.clearTimeout(playback.timeoutId);
    playback.timeoutId = null;
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
    playback.audio = null;
    activeVoiceAudio = null;
    if (error?.name === "NotAllowedError") {
      finishPlayback(playback, "blocked", error);
      return;
    }
    speakWithDeviceVoice(text, profileId, { maxDurationMs, playback, rate });
  };
  audio.preload = "metadata";
  audio.volume = 0.96;
  audio.playbackRate = rate;
  playback.audio = audio;
  audio.addEventListener("ended", () => {
    if (session === voiceSession && activeVoiceAudio === audio) finishPlayback(playback, "ended");
  }, { once: true });
  audio.addEventListener("error", () => fallback(), { once: true });
  activeVoiceAudio = audio;
  playback.timeoutId = window.setTimeout(() => {
    if (session === voiceSession) fallback();
  }, maxDurationMs);
  audio.play().catch(fallback);
  return playback;
}
