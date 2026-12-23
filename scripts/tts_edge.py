#!/usr/bin/env python3
"""English TTS with Edge TTS + word-level timestamps (no Whisper needed).

Streams audio to an .mp3 file and collects WordBoundary events from the
same stream, then writes a flat timestamps file:

    [{"word": "Hello", "start": 0.0, "end": 0.25}, ...]

Usage (run from the repo root):
    python scripts/tts_edge.py --text "Hello world, this is a test."
    python scripts/tts_edge.py --file workspace/script_en.txt --voice en-US-AndrewNeural

Defaults:
    --voice       en-US-AndrewNeural
    --out         workspace/audio.mp3
    --timestamps  workspace/timestamps.json

Install:  pip install edge-tts
Relative paths are resolved against the repo root (parent of scripts/).
"""

from __future__ import annotations

import argparse
import asyncio
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TICKS_PER_SECOND = 10_000_000  # Edge TTS offsets/durations are in 100-ns ticks


def configure_utf8_stdio() -> None:
    for stream in (sys.stdout, sys.stderr):
        try:
            stream.reconfigure(encoding="utf-8", errors="replace")
        except (AttributeError, ValueError):
            pass


def resolve(path_str: str) -> Path:
    p = Path(path_str).expanduser()
    return p if p.is_absolute() else (ROOT / p)


async def synthesize(text: str, voice: str, out_path: Path, ts_path: Path) -> list[dict]:
    try:
        import edge_tts
    except ImportError as exc:
        raise SystemExit(
            "edge-tts o'rnatilmagan. O'rnating:  pip install edge-tts"
        ) from exc

    words: list[dict] = []
    out_path.parent.mkdir(parents=True, exist_ok=True)
    ts_path.parent.mkdir(parents=True, exist_ok=True)

    communicate = edge_tts.Communicate(text, voice)
    with open(out_path, "wb") as handle:
        async for chunk in communicate.stream():
            ctype = chunk.get("type")
            if ctype == "audio":
                handle.write(chunk["data"])
            elif ctype == "WordBoundary":
                word = " ".join(str(chunk.get("text", "")).split())
                if not word:
                    continue
                start = float(chunk.get("offset", 0)) / TICKS_PER_SECOND
                end = start + float(chunk.get("duration", 0)) / TICKS_PER_SECOND
                start, end = round(start, 3), round(max(end, start + 0.01), 3)
                words.append({"word": word, "start": start, "end": end})

    words.sort(key=lambda w: w["start"])
    with open(ts_path, "w", encoding="utf-8", newline="\n") as handle:
        json.dump(words, handle, ensure_ascii=False, indent=2)
        handle.write("\n")
    return words


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Edge TTS (EN) + WordBoundary timestamps -> workspace/audio.mp3 + workspace/timestamps.json"
    )
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument("--text", help="Matnni to'g'ridan-to'g'ri berish")
    group.add_argument("--file", type=Path, help="Matn fayli (.txt)")
    parser.add_argument("--voice", default="en-US-AndrewNeural", help="Edge TTS ovozi (default: en-US-AndrewNeural)")
    parser.add_argument("--out", default="workspace/audio.mp3", help="Chiquvchi MP3 (default: workspace/audio.mp3)")
    parser.add_argument("--timestamps", default="workspace/timestamps.json", help="Vaqtlar JSON (default: workspace/timestamps.json)")
    return parser.parse_args()


def main() -> int:
    configure_utf8_stdio()
    args = parse_args()

    if args.file:
        file_path = resolve(str(args.file))
        if not file_path.is_file():
            raise SystemExit(f"Matn fayli topilmadi: {file_path}")
        text = " ".join(file_path.read_text(encoding="utf-8").split())
    else:
        text = " ".join(str(args.text).split())
    if not text:
        raise SystemExit("Matn bo'sh.")

    out_path, ts_path = resolve(args.out), resolve(args.timestamps)
    print(f"[tts] voice={args.voice} | text={len(text)} chars")
    print(f"[tts] audio -> {out_path}")
    words = asyncio.run(synthesize(text, args.voice, out_path, ts_path))
    print(f"[tts] {len(words)} words -> {ts_path}")
    if words:
        print(f"[tts] duration ~= {words[-1]['end']:.2f} s")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
