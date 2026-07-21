#!/usr/bin/env python3
import asyncio
import json
from pathlib import Path
import edge_tts

ROOT = Path(__file__).resolve().parents[2]
OUTPUT = ROOT / "apps/frontend/public/assets/group5/voices"

VOICE_PROFILES = {
    "白佳月": {
        "voice": "zh-CN-XiaoyiNeural", # Female, Lively
        "rate": "-5%",
        "pitch": "+0Hz"
    },
    "陈天中": {
        "voice": "zh-CN-YunjianNeural", # Male, Passionate
        "rate": "-5%",
        "pitch": "+0Hz"
    },
    "王一飞": {
        "voice": "zh-CN-YunxiaNeural", # Male, Cute/Younger brother
        "rate": "-5%",
        "pitch": "+0Hz"
    },
    "王一雪": {
        "voice": "zh-CN-XiaoxiaoNeural", # Female, Warm
        "rate": "-5%",
        "pitch": "+0Hz"
    },
    "刘明": {
        "voice": "zh-CN-YunxiNeural", # Male, Sunshine
        "rate": "-5%",
        "pitch": "+0Hz"
    },
    "杨同乐": {
        "voice": "zh-CN-YunyangNeural", # Male, Professional
        "rate": "-5%",
        "pitch": "+0Hz"
    }
}

LINES = [
    # Lesson 13 (白佳月 & 陈天中)
    ("hsk2-l13-01", "白佳月", "时间过得真快啊！新年就要到了。"),
    ("hsk2-l13-02", "陈天中", "这一年王老师教我们中文，每天工作都很累。"),
    ("hsk2-l13-03", "白佳月", "是啊。她教得很好。因为她，我们都非常爱上中文课。"),
    ("hsk2-l13-04", "陈天中", "我们给她准备个新年礼物吧。你觉得送给她什么好呢？"),
    ("hsk2-l13-05", "白佳月", "王老师喜欢花，就送给她花吧。"),
    ("hsk2-l13-06", "陈天中", "那我们去花店看看，现在买花的人多，希望花店还有漂亮的花。"),
    
    # Lesson 14 (王一飞 & 王一雪)
    ("hsk2-l14-01", "王一飞", "姐，今年春节你回 school 吗？" if False else "姐，今年春节你回学校吗？"),
    ("hsk2-l14-02", "王一雪", "我不回去了。我想留在这里过年。"),
    ("hsk2-l14-03", "王一飞", "留在这儿？一个人过年多没意思啊！"),
    ("hsk2-l14-04", "王一雪", "没关系，刘明和杨同乐也留在这里，我们决定一起过年。"),
    ("hsk2-l14-05", "王一飞", "太好了！那你们打算做什么？"),
    ("hsk2-l14-06", "王一雪", "我们打算一起包饺子。你看，我买回来很多肉和白菜，桌子上也放着包饺子的工具呢。"),
    
    # Lesson 15 (刘明 & 杨同乐)
    ("hsk2-l15-01", "刘明", "杨同乐，你以前去过中国吗？"),
    ("hsk2-l15-02", "杨同乐", "去过。去年我去过一次北京和上海。"),
    ("hsk2-l15-03", "刘明", "你觉得那里怎么样？"),
    ("hsk2-l15-04", "杨同乐", "非常有意思！虽然时间很短，但我学到了很多。我想再去一次中国。"),
    ("hsk2-l15-05", "刘明", "听说西安的历史很有名，你打算去那里看看吗？"),
    ("hsk2-l15-06", "杨同乐", "是的。不过西安的冬天没有北京冷，我想秋天去，那里的门票也不贵。")
]

async def synthesize(stem: str, speaker: str, text: str, semaphore: asyncio.Semaphore) -> dict:
    profile = VOICE_PROFILES[speaker]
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
                if destination.stat().st_size < 100:
                    raise RuntimeError("generated audio was too small")
                break
            except Exception as e:
                destination.unlink(missing_ok=True)
                if attempt == 3:
                    raise e
                await asyncio.sleep(attempt * 1.5)
    return {
        "file": destination.name,
        "speaker": speaker,
        "voice": profile["voice"],
        "text": text,
        "bytes": destination.stat().st_size,
    }

async def main() -> None:
    OUTPUT.mkdir(parents=True, exist_ok=True)
    semaphore = asyncio.Semaphore(3)
    generated = await asyncio.gather(
        *(synthesize(stem, speaker, text, semaphore) for stem, speaker, text in LINES)
    )
    manifest = {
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
