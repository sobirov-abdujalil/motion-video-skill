#!/usr/bin/env python3
"""Extract ONLY word start/end times from audio with faster-whisper.

Used for Uzbek (forced alignment): the recognized text is discarded by
scripts/align_script.mjs — only timings are kept and re-attached to the
clean Uzbek Latin script. This file keeps the raw result for debugging.

Input : workspace/audio.mp3  (or workspace/raw.mp4 in Enhance Mode)
Output: workspace/whisper_raw.json
        {"words": [{"word": ..., "start": ..., "end": ...}, ...],
         "segments": [{"id": ..., "start": ..., "end": ..., "text": ..., "words": [...]}, ...],
         ...metadata}

Model: turbo by default, device="cpu", compute_type="int8", word_timestamps=True.

Usage (run from the repo root):
    python scripts/align_whisper.py
    python scripts/align_whisper.py --audio workspace/raw.mp4 --out workspace/whisper_raw.json

Install:  pip install faster-whisper
Relative paths are resolved against the repo root (parent of scripts/).
"""

from __future__ import annotations

import argparse
import json
import os
import sys
import time
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent


def configure_utf8_stdio() -> None:
    for stream in (sys.stdout, sys.stderr):
        try:
            stream.reconfigure(encoding="utf-8", errors="replace")
        except (AttributeError, ValueError):
            pass


def resolve(path_str: str) -> Path:
    p = Path(path_str).expanduser()
    return p if p.is_absolute() else (ROOT / p)


def write_atomic(path: Path, content: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name(path.name + ".tmp")
    with open(tmp, "w", encoding="utf-8", newline="\n") as handle:
        handle.write(content)
    os.replace(tmp, path)


def load_model(model_name: str, cpu_threads: int) -> Any:
    try:
        from faster_whisper import WhisperModel
    except ImportError as exc:
        raise SystemExit(
            "faster-whisper o'rnatilmagan. O'rnating:  pip install faster-whisper"
        ) from exc
    print(f"[align] model={model_name} (cpu / int8) yuklanmoqda...", flush=True)
    return WhisperModel(
        model_name,
        device="cpu",
        compute_type="int8",
        cpu_threads=cpu_threads,
        num_workers=1,
    )


def transcribe(audio_path: Path, model_name: str, language: str, cpu_threads: int) -> dict[str, Any]:
    if not audio_path.is_file():
        raise SystemExit(
            f"Audio topilmadi: {audio_path}\n"
            "Avval ovozni tayyorlang: EN uchun scripts/tts_edge.py, "
            "UZ uchun workspace/audio.mp3 ni joylang."
        )
    model = load_model(model_name, cpu_threads)
    started = time.perf_counter()
    segments_iter, info = model.transcribe(
        str(audio_path),
        language=language or None,
        task="transcribe",
        beam_size=5,
        word_timestamps=True,
        vad_filter=False,
        condition_on_previous_text=False,
        log_progress=False,
    )

    duration_exact = float(info.duration)
    segments: list[dict[str, Any]] = []
    flat_words: list[dict[str, Any]] = []

    def clamp(value: float) -> float:
        return round(min(max(float(value), 0.0), duration_exact), 3)

    for raw in segments_iter:
        words = []
        for w in raw.words or []:
            text = " ".join(str(w.word).split())
            if not text:
                continue
            start = clamp(w.start)
            end = max(start + 0.01, clamp(w.end))
            entry = {"word": text, "start": start, "end": round(end, 3)}
            words.append(entry)
            flat_words.append(entry)
        text = " ".join(str(raw.text).split()) or " ".join(w["word"] for w in words)
        if not text and not words:
            continue
        seg_start = clamp(raw.start)
        segments.append(
            {
                "id": len(segments),
                "start": seg_start,
                "end": round(max(seg_start + 0.01, clamp(raw.end)), 3),
                "text": text,
                "words": words,
            }
        )

    return {
        "audio_file": str(audio_path),
        "language": getattr(info, "language", None) or language,
        "model": model_name,
        "device": "cpu",
        "compute_type": "int8",
        "duration": round(duration_exact, 3),
        "word_count": len(flat_words),
        "transcription_seconds": round(time.perf_counter() - started, 2),
        "words": flat_words,
        "segments": segments,
    }


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="faster-whisper: faqat start/end vaqtlarini workspace/whisper_raw.json ga chiqarish"
    )
    parser.add_argument(
        "--audio",
        default="workspace/audio.mp3",
        help="Kirish audio/video (default: workspace/audio.mp3; bo'lmasa workspace/raw.mp4 olinadi)",
    )
    parser.add_argument("--out", default="workspace/whisper_raw.json", help="Chiquvchi JSON (default: workspace/whisper_raw.json)")
    parser.add_argument("--model", default="turbo", help="Whisper modeli (default: turbo)")
    parser.add_argument("--language", default="uz", help="Til kodi (default: uz; avtomatik uchun bo'sh '')")
    parser.add_argument(
        "--cpu-threads",
        type=int,
        default=max(1, min(os.cpu_count() or 4, 12)),
        help="CTranslate2 CPU threadlari soni",
    )
    return parser.parse_args()


def main() -> int:
    configure_utf8_stdio()
    args = parse_args()
    audio_path = resolve(args.audio)
    if not audio_path.is_file():
        fallback = ROOT / "workspace" / "raw.mp4"
        if fallback.is_file():
            audio_path = fallback
            print(f"[align] {args.audio} topilmadi, Enhance Mode fayli olindi: {audio_path}")
    out_path = resolve(args.out)

    result = transcribe(audio_path, args.model, args.language, max(1, args.cpu_threads))
    write_atomic(out_path, json.dumps(result, ensure_ascii=False, indent=2) + "\n")
    print(f"[align] {result['word_count']} words, duration={result['duration']}s -> {out_path}")
    print("[align] Endi: node scripts/align_script.mjs")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
