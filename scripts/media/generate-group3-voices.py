#!/usr/bin/env python3
"""Generate the Group 3 Lesson 10 dialogue voice assets.

Requires edge-tts (`python -m pip install edge-tts`). The generated MP3 files are
checked into the web assets so learners never download a TTS model at runtime.
"""

from __future__ import annotations

import asyncio
import json
from pathlib import Path

import edge_tts


ROOT = Path(__file__).resolve().parents[2]
OUTPUT = ROOT / "apps/frontend/public/assets/group3/voices"

VOICE_PROFILES = {
    "wang": {
        "name": "Wang Yixue",
        "voice": "zh-CN-XiaoxiaoNeural",
        "rate": "-12%",
        "pitch": "+10Hz",
        "character": "王一雪",
        "personality": "warm learner voice",
    },
    "shopAssistant": {
        "name": "Shop Assistant",
        "voice": "zh-CN-XiaoyiNeural",
        "rate": "-6%",
        "pitch": "-5Hz",
        "character": "售货员（小店）",
        "personality": "lively service voice",
    },
    "fruitVendor": {
        "name": "Fruit Vendor",
        "voice": "zh-CN-YunyangNeural",
        "rate": "-8%",
        "pitch": "-10Hz",
        "character": "售货员（菜市场）",
        "personality": "professional vendor voice",
    },
    "liu": {
        "name": "Liu Ming",
        "voice": "zh-CN-YunxiNeural",
        "rate": "-5%",
        "pitch": "+3Hz",
        "character": "刘明",
        "personality": "sunny conversational voice",
    },
}

LINES = [
    ("cup-01", "wang", "请问，有杯子吗？"),
    ("cup-02", "shopAssistant", "有，杯子在这边。"),
    ("cup-03", "wang", "多少钱一个？"),
    ("cup-04", "shopAssistant", "这些五块钱一个，那些十块钱一个。"),
    ("cup-05", "wang", "我买这个吧。"),
    ("fruit-01", "wang", "这儿的水果真不少！"),
    ("fruit-02", "fruitVendor", "您想买什么？"),
    ("fruit-03", "wang", "我想买两斤苹果。"),
    ("fruit-04", "fruitVendor", "苹果三块五一斤。这些七块二，七块钱吧。"),
    ("fruit-05", "wang", "好的，这儿的苹果真便宜！"),
    ("clothes-01", "wang", "这家商店衣服真多！这件一百元，怎么样？"),
    ("clothes-02", "liu", "好看，也不贵。"),
    ("clothes-03", "wang", "小雪能穿，买一件吧。"),
    ("clothes-04", "liu", "好的。小明能穿吗？"),
    ("clothes-05", "wang", "不能。这些是女孩子穿的衣服，男孩子的衣服在那儿。"),
    ("clothes-06", "liu", "好的。"),
]


async def synthesize(stem: str, profile_id: str, text: str, semaphore: asyncio.Semaphore) -> dict:
    profile = VOICE_PROFILES[profile_id]
    destination = OUTPUT / f"{stem}.mp3"
    async with semaphore:
        for attempt in range(1, 4):
            try:
                communicate = edge_tts.Communicate(
                    text,
                    profile["voice"],
                    rate=profile["rate"],
                    pitch=profile["pitch"],
                )
                await communicate.save(destination)
                if destination.stat().st_size < 1_000:
                    raise RuntimeError("generated audio was unexpectedly small")
                break
            except Exception:
                destination.unlink(missing_ok=True)
                if attempt == 3:
                    raise
                await asyncio.sleep(attempt * 1.5)
    return {
        "file": destination.name,
        "profile": profile_id,
        "voice": profile["voice"],
        "text": text,
        "bytes": destination.stat().st_size,
    }


async def main() -> None:
    OUTPUT.mkdir(parents=True, exist_ok=True)
    semaphore = asyncio.Semaphore(3)
    generated = await asyncio.gather(
        *(synthesize(stem, profile_id, text, semaphore) for stem, profile_id, text in LINES)
    )
    manifest = {
        "lesson": "HSK 1 Lesson 10",
        "generator": f"edge-tts {edge_tts.__version__}",
        "profiles": VOICE_PROFILES,
        "files": generated,
    }
    (OUTPUT / "manifest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    print(f"Generated {len(generated)} voice lines in {OUTPUT}")


if __name__ == "__main__":
    asyncio.run(main())
