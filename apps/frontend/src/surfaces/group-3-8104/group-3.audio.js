import { GROUP3_VOICE_PROFILES } from "./data/voices.js";

let activeVoiceAudio = null;
let activeVoiceUtterance = null;
let voiceSession = 0;

export function stopChineseVoice() {
  voiceSession += 1;
  if (activeVoiceAudio) {
    const audio = activeVoiceAudio;
    activeVoiceAudio = null;
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
  }
  if (activeVoiceUtterance) {
    activeVoiceUtterance.onend = null;
    activeVoiceUtterance.onerror = null;
    activeVoiceUtterance = null;
  }
  window.speechSynthesis?.cancel();
}

export function speakWithDeviceVoice(text, profileId) {
  if (!window.speechSynthesis) return;
  const profile = GROUP3_VOICE_PROFILES[profileId] || GROUP3_VOICE_PROFILES.wang;
  const voices = window.speechSynthesis.getVoices();
  const chineseVoices = voices.filter((voice) => /^zh[-_]/i.test(voice.lang));
  const hintedVoice = chineseVoices.find((voice) => profile.browserHints.some((hint) => voice.name.toLowerCase().includes(hint)));
  const profileIndex = Object.keys(GROUP3_VOICE_PROFILES).indexOf(profileId);
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "zh-CN";
  utterance.voice = hintedVoice || chineseVoices[Math.max(0, profileIndex) % Math.max(1, chineseVoices.length)] || null;
  utterance.rate = profile.fallbackRate;
  utterance.pitch = profile.fallbackPitch;
  utterance.onend = () => {
    if (activeVoiceUtterance === utterance) activeVoiceUtterance = null;
  };
  utterance.onerror = utterance.onend;
  activeVoiceUtterance = utterance;
  window.speechSynthesis.speak(utterance);
}

export function speakChinese(text, { audioSrc = "", profileId = "wang" } = {}) {
  stopChineseVoice();
  const session = voiceSession;
  if (!audioSrc || typeof Audio === "undefined") {
    speakWithDeviceVoice(text, profileId);
    return;
  }

  const audio = new Audio(audioSrc);
  let fallbackStarted = false;
  const fallback = () => {
    if (fallbackStarted || activeVoiceAudio !== audio || session !== voiceSession) return;
    fallbackStarted = true;
    if (activeVoiceAudio === audio) activeVoiceAudio = null;
    speakWithDeviceVoice(text, profileId);
  };
  audio.preload = "metadata";
  audio.volume = 0.96;
  audio.addEventListener("ended", () => {
    if (session === voiceSession && activeVoiceAudio === audio) activeVoiceAudio = null;
  }, { once: true });
  audio.addEventListener("error", fallback, { once: true });
  activeVoiceAudio = audio;
  audio.play().catch(fallback);
}

