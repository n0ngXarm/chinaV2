import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";

import {
  speakChinese,
  speakWithDeviceVoice,
  stopChineseVoice,
} from "../../src/surfaces/group-3-8104/group-3.audio.js";

/*
Behavior covered (matches the deployed group-3 audio contract):
1. A local dialogue file starts playback with preload and volume.
2. A failed local file falls back to a Chinese device voice.
3. Stopping cancels the active audio element and any TTS utterance.
4. Missing speech synthesis APIs are a safe no-op.
*/

class FakeAudio {
  static instances = [];
  static playError = null;

  constructor(src) {
    this.src = src;
    this.listeners = new Map();
    this.loadCalls = 0;
    this.pauseCalls = 0;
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
  }
}

class FakeVoice {
  constructor(name, lang) {
    this.name = name;
    this.lang = lang;
  }
}

class FakeUtterance {
  constructor(text) {
    this.text = text;
    this.lang = "";
    this.rate = 1;
    this.pitch = 1;
    this.voice = null;
  }
}

class FakeSpeechSynthesis {
  constructor() {
    this.speakCalls = [];
    this.cancelCalls = 0;
  }

  getVoices() {
    return [
      new FakeVoice("Google 普通话（中国大陆）", "zh-CN"),
      new FakeVoice("Microsoft Xiaoxiao Online (Natural) - Chinese (Mainland)", "zh-CN"),
      new FakeVoice("Samantha", "en-US"),
    ];
  }

  speak(utterance) {
    this.speakCalls.push(utterance);
  }

  cancel() {
    this.cancelCalls += 1;
  }
}

beforeEach(() => {
  FakeAudio.instances = [];
  FakeAudio.playError = null;
  globalThis.window = globalThis;
  globalThis.Audio = FakeAudio;
  globalThis.speechSynthesis = new FakeSpeechSynthesis();
  globalThis.SpeechSynthesisUtterance = FakeUtterance;
});

afterEach(() => {
  stopChineseVoice();
  delete globalThis.window;
  delete globalThis.Audio;
  delete globalThis.speechSynthesis;
  delete globalThis.SpeechSynthesisUtterance;
});

test("local dialogue audio starts playback with preload and volume", () => {
  speakChinese("你好", { audioSrc: "/audio/ni-hao.mp3" });
  assert.equal(FakeAudio.instances.length, 1);
  const audio = FakeAudio.instances[0];
  assert.equal(audio.src, "/audio/ni-hao.mp3");
  assert.equal(audio.preload, "metadata");
  assert.equal(audio.volume, 0.96);
  assert.equal(globalThis.speechSynthesis.speakCalls.length, 0);
});

test("a failed local file falls back to a Chinese device voice", async () => {
  FakeAudio.playError = new DOMException("NotAllowedError", "NotAllowedError");
  speakChinese("你好", { audioSrc: "/audio/ni-hao.mp3" });
  await Promise.resolve();
  await Promise.resolve();
  assert.equal(globalThis.speechSynthesis.speakCalls.length, 1);
  const utterance = globalThis.speechSynthesis.speakCalls[0];
  assert.equal(utterance.text, "你好");
  assert.equal(utterance.lang, "zh-CN");
});

test("stopping cancels the active audio element and any TTS utterance", () => {
  stopChineseVoice();
  const tts = globalThis.speechSynthesis;
  tts.cancelCalls = 0;
  speakChinese("你好", { audioSrc: "/audio/ni-hao.mp3" });
  const audio = FakeAudio.instances[0];
  speakWithDeviceVoice("你好", "wang");
  stopChineseVoice();
  assert.equal(audio.pauseCalls, 1);
  assert.ok(audio.removedAttributes.includes("src"));
  assert.ok(audio.loadCalls >= 1);
  assert.equal(tts.cancelCalls, 2);
});

test("missing speech synthesis APIs are a safe no-op", () => {
  delete globalThis.speechSynthesis;
  delete globalThis.SpeechSynthesisUtterance;
  assert.doesNotThrow(() => speakWithDeviceVoice("你好", "wang"));
  speakChinese("你好");
  assert.doesNotThrow(() => stopChineseVoice());
});
