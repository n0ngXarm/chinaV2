import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";

import {
  speakChinese,
  speakWithDeviceVoice,
  stopChineseVoice,
} from "../../src/surfaces/group-3-8104/group-3.audio.js";

/*
Test cases:
1. A local dialogue file resolves with `ended` and applies the requested speed.
2. Explicit cancellation resolves the active playback once as `cancelled`.
3. Browser autoplay rejection resolves as `blocked` without attempting device TTS.
4. A failed local file falls back to a Chinese device voice and resolves on speech end.
5. Missing browser speech APIs resolve as `unavailable` instead of hanging.
6. A device voice that never ends resolves deterministically as `timeout`.
7. Device TTS selects a matching Chinese voice and clamps the effective speaking rate.
8. Cancelling a stale playback handle cannot cancel the newer active manual voice.
*/

class FakeAudio {
  static instances = [];
  static playError = null;

  constructor(src) {
    this.src = src;
    this.listeners = new Map();
    this.loadCalls = 0;
    this.pauseCalls = 0;
    this.playbackRate = 1;
    this.preload = "";
    this.removedAttributes = [];
    this.volume = 1;
    FakeAudio.instances.push(this);
  }

  addEventListener(type, listener) {
    this.listeners.set(type, listener);
  }

  emit(type, event = {}) {
    this.listeners.get(type)?.(event);
  }

  load() {
    this.loadCalls += 1;
  }

  pause() {
    this.pauseCalls += 1;
  }

  play() {
    return FakeAudio.playError
      ? Promise.reject(FakeAudio.playError)
      : Promise.resolve();
  }

  removeAttribute(name) {
    this.removedAttributes.push(name);
    if (name === "src") this.src = "";
  }
}

class FakeUtterance {
  constructor(text) {
    this.text = text;
  }
}

function installBrowserMocks({ speech = true, voices = [] } = {}) {
  const synthesis = speech
    ? {
        cancelCalls: 0,
        getVoices: () => voices,
        speakCalls: [],
        cancel() {
          this.cancelCalls += 1;
        },
        speak(utterance) {
          this.speakCalls.push(utterance);
        },
      }
    : undefined;

  globalThis.window = {
    clearTimeout,
    setTimeout,
    speechSynthesis: synthesis,
  };
  globalThis.Audio = FakeAudio;
  globalThis.SpeechSynthesisUtterance = speech ? FakeUtterance : undefined;
  return synthesis;
}

beforeEach(() => {
  FakeAudio.instances = [];
  FakeAudio.playError = null;
  installBrowserMocks();
  stopChineseVoice();
});

afterEach(() => {
  stopChineseVoice();
  delete globalThis.Audio;
  delete globalThis.SpeechSynthesisUtterance;
  delete globalThis.window;
});

test("local dialogue audio resolves when playback ends", { concurrency: false }, async () => {
  const synthesis = installBrowserMocks();
  const playback = speakChinese("你好", {
    audioSrc: "/group3/assets/group3/voices/test.mp3",
    profileId: "wang",
    rate: 1.15,
  });
  const audio = FakeAudio.instances[0];

  assert.equal(audio.preload, "metadata");
  assert.equal(audio.playbackRate, 1.15);
  assert.equal(audio.volume, 0.96);
  audio.emit("ended");

  assert.deepEqual(await playback.completion, { error: null, status: "ended" });
  assert.equal(synthesis.speakCalls.length, 0);
  assert.equal(audio.pauseCalls, 1);
  assert.deepEqual(audio.removedAttributes, ["src"]);
});

test("stopping active playback resolves it as cancelled only once", { concurrency: false }, async () => {
  const playback = speakChinese("谢谢", { audioSrc: "/voice.mp3" });
  const audio = FakeAudio.instances[0];

  stopChineseVoice();
  audio.emit("ended");

  assert.deepEqual(await playback.completion, { error: null, status: "cancelled" });
  assert.equal(audio.pauseCalls, 1);
});

test("an autoplay permission rejection resolves as blocked", { concurrency: false }, async () => {
  const synthesis = installBrowserMocks();
  const error = Object.assign(new Error("gesture required"), { name: "NotAllowedError" });
  FakeAudio.playError = error;

  const playback = speakChinese("请问", { audioSrc: "/voice.mp3" });
  const result = await playback.completion;

  assert.equal(result.status, "blocked");
  assert.equal(result.error, error);
  assert.equal(synthesis.speakCalls.length, 0);
});

test("a failed dialogue file falls back to the matching Chinese device voice", { concurrency: false }, async () => {
  const voices = [
    { lang: "en-US", name: "English" },
    { lang: "zh-CN", name: "Microsoft Xiaoxiao Online" },
  ];
  const synthesis = installBrowserMocks({ voices });
  const playback = speakChinese("苹果多少钱", {
    audioSrc: "/missing.mp3",
    profileId: "wang",
  });

  FakeAudio.instances[0].emit("error");
  assert.equal(synthesis.speakCalls.length, 1);
  const utterance = synthesis.speakCalls[0];
  assert.equal(utterance.lang, "zh-CN");
  assert.equal(utterance.voice, voices[1]);
  utterance.onend();

  assert.deepEqual(await playback.completion, { error: null, status: "ended" });
});

test("missing speech APIs resolve as unavailable", { concurrency: false }, async () => {
  installBrowserMocks({ speech: false });
  globalThis.Audio = undefined;

  const playback = speakChinese("再见", { audioSrc: "" });

  assert.deepEqual(await playback.completion, { error: null, status: "unavailable" });
});

test("device speech that never ends resolves as timeout", { concurrency: false }, async () => {
  installBrowserMocks({ voices: [{ lang: "zh-CN", name: "Chinese" }] });
  const playback = speakWithDeviceVoice("一杯茶", "wang", { maxDurationMs: 5 });

  assert.deepEqual(await playback.completion, { error: null, status: "timeout" });
});

test("device speech applies profile selection and clamps rate", { concurrency: false }, async () => {
  const voices = [
    { lang: "zh-CN", name: "Generic Chinese" },
    { lang: "zh-CN", name: "Yunyang Natural" },
  ];
  const synthesis = installBrowserMocks({ voices });
  const playback = speakWithDeviceVoice("一斤饺子", "restaurantServer", {
    maxDurationMs: 100,
    rate: 99,
  });
  const utterance = synthesis.speakCalls[0];

  assert.equal(utterance.voice, voices[1]);
  assert.equal(utterance.rate, 2);
  assert.equal(utterance.pitch, 0.82);
  utterance.onend();
  assert.equal((await playback.completion).status, "ended");
});

test("a stale playback cleanup cannot cancel the newer active voice", { concurrency: false }, async () => {
  const autoplay = speakChinese("第一句", { audioSrc: "/autoplay.mp3" });
  const autoplayAudio = FakeAudio.instances[0];
  const manual = speakChinese("手动播放", { audioSrc: "/manual.mp3" });
  const manualAudio = FakeAudio.instances[1];

  autoplay.cancel();
  assert.deepEqual(await autoplay.completion, { error: null, status: "cancelled" });
  assert.equal(autoplayAudio.pauseCalls, 1);
  assert.equal(manualAudio.pauseCalls, 0);

  manualAudio.emit("ended");
  assert.deepEqual(await manual.completion, { error: null, status: "ended" });
  assert.equal(manualAudio.pauseCalls, 1);
});
