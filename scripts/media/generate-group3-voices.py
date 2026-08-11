#!/usr/bin/env python3
"""Generate the Group 3 Lesson 10 dialogue voice assets in lesson-first paths.

Requires edge-tts (`python -m pip install edge-tts`). The generated MP3 files are
checked into the web assets so learners never download a TTS model at runtime.
"""

from __future__ import annotations

import asyncio
import json
from pathlib import Path

import edge_tts


ROOT = Path(__file__).resolve().parents[2]
ASSET_ROOT = ROOT / "apps/frontend/public/assets/group3"
MANIFEST = ASSET_ROOT / "audio/manifest.json"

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


def canonical_destination(entry: dict) -> Path:
    canonical_file = entry.get("canonicalFile")
    if not canonical_file:
        raise RuntimeError(f"Manifest entry has no canonicalFile: {entry.get('file', '<unknown>')}")
    destination = (ASSET_ROOT / canonical_file).resolve()
    if ASSET_ROOT.resolve() not in destination.parents:
        raise RuntimeError(f"Unsafe canonicalFile outside Group 3 assets: {canonical_file}")
    return destination


async def synthesize(
    stem: str,
    profile_id: str,
    text: str,
    semaphore: asyncio.Semaphore,
    existing_entry: dict,
) -> dict:
    profile = VOICE_PROFILES[profile_id]
    destination = canonical_destination(existing_entry)
    destination.parent.mkdir(parents=True, exist_ok=True)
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
        **existing_entry,
        "file": f"{stem}.mp3",
        "profile": profile_id,
        "voice": profile["voice"],
        "text": text,
        "bytes": destination.stat().st_size,
    }


async def main() -> None:
    ASSET_ROOT.mkdir(parents=True, exist_ok=True)
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    existing_by_file = {entry["file"]: entry for entry in manifest.get("files", [])}
    missing_entries = [f"{stem}.mp3" for stem, _, _ in LINES if f"{stem}.mp3" not in existing_by_file]
    if missing_entries:
        raise RuntimeError("Canonical manifest is missing rows: " + ", ".join(missing_entries))
    semaphore = asyncio.Semaphore(3)
    generated = await asyncio.gather(
        *(
            synthesize(stem, profile_id, text, semaphore, existing_by_file[f"{stem}.mp3"])
            for stem, profile_id, text in LINES
        )
    )
    generated_by_file = {entry["file"]: entry for entry in generated}
    merged_files = [generated_by_file.get(entry["file"], entry) for entry in manifest.get("files", [])]
    updated_manifest = {
        **manifest,
        "generator": f"edge-tts {edge_tts.__version__}",
        "profiles": {**manifest.get("profiles", {}), **VOICE_PROFILES},
        "files": merged_files,
    }
    MANIFEST.write_text(
        json.dumps(updated_manifest, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    print(f"Generated {len(generated)} voice lines in canonical lesson directories")


if __name__ == "__main__":
    asyncio.run(main())
