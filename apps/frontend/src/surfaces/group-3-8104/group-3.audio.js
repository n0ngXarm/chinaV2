import { GROUP3_VOICE_PROFILES } from "./data/voices.js";

let activeVoiceAudio = null;

export function stopChineseVoice() {
  if (activeVoiceAudio) {
    const audio = activeVoiceAudio;
    activeVoiceAudio = null;
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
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
  window.speechSynthesis.speak(utterance);
}

export function speakChinese(text, { audioSrc = "", profileId = "wang" } = {}) {
  stopChineseVoice();
  if (!audioSrc || typeof Audio === "undefined") {
    speakWithDeviceVoice(text, profileId);
    return;
  }

  const audio = new Audio(audioSrc);
  let fallbackStarted = false;
  const fallback = () => {
    if (fallbackStarted || activeVoiceAudio !== audio) return;
    fallbackStarted = true;
    if (activeVoiceAudio === audio) activeVoiceAudio = null;
    speakWithDeviceVoice(text, profileId);
  };
  audio.preload = "auto";
  audio.volume = 0.96;
  audio.addEventListener("ended", () => { if (activeVoiceAudio === audio) activeVoiceAudio = null; }, { once: true });
  audio.addEventListener("error", fallback, { once: true });
  activeVoiceAudio = audio;
  audio.play().catch(fallback);
}


