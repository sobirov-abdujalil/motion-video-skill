#!/usr/bin/env python3
"""Transcribe an audio file with faster-whisper and save word-level timestamps.

Default paths:
  audio:      C:\\video\\audio\\audio.mp3
  JSON:       C:\\video\\timestamps.json
  transcript: C:\\video\\transcript.txt

Model order: turbo -> large-v3. CPU-only (int8) is used on this machine.
"""

from __future__ import annotations

import argparse
import json
import os
import sys
import time
from pathlib import Path
from typing import Any

BASE_DIR = Path(__file__).resolve().parent
DEFAULT_AUDIO = BASE_DIR / "audio" / "audio.mp3"
DEFAULT_JSON = BASE_DIR / "timestamps.json"
DEFAULT_TXT = BASE_DIR / "transcript.txt"

# "turbo" is the preferred model; fall back to "large-v3" if it cannot be loaded.
MODEL_CANDIDATES: list[tuple[str, str]] = [
    ("turbo", "mobiuslabsgmbh/faster-whisper-large-v3-turbo"),
    ("large-v3", "Systran/faster-whisper-large-v3"),
]


def configure_utf8_stdio() -> None:
    """Avoid Windows cp1252 encoding errors for Uzbek/Latin punctuation."""
    for stream in (sys.stdout, sys.stderr):
        try:
            stream.reconfigure(encoding="utf-8", errors="replace")
        except (AttributeError, ValueError):
            pass


def format_timestamp(seconds: float) -> str:
    """Format seconds as MM:SS.ss (centisecond precision)."""
    total_cs = int(round(max(0.0, float(seconds)) * 100))
    minutes, remainder = divmod(total_cs, 6000)
    secs, centis = divmod(remainder, 100)
    return f"{minutes:02d}:{secs:02d}.{centis:02d}"


def load_model(
    requested_model: str,
    cpu_threads: int,
) -> tuple[str, str, Any, str]:
    """Load the first usable model on CPU with int8 quantization."""
    try:
        from faster_whisper import WhisperModel
        from faster_whisper.utils import download_model
    except ImportError as exc:  # pragma: no cover - depends on local environment
        raise SystemExit(
            "faster-whisper o'rnatilmagan. O'rnating: "
            "python -m pip install faster-whisper"
        ) from exc

    candidates = MODEL_CANDIDATES
    if requested_model != "auto":
        candidates = [c for c in MODEL_CANDIDATES if c[0] == requested_model]
        if not candidates:
            raise SystemExit(f"Noma'lum model: {requested_model}")

    errors: list[str] = []
    for model_name, repo_id in candidates:
        print(f"[model] {model_name} tayyorlanmoqda ({repo_id})...", flush=True)
        try:
            local_only = True
            try:
                model_path = download_model(repo_id, local_files_only=True)
                print(f"[model] Keshdan topildi: {model_path}", flush=True)
            except Exception as cache_exc:
                print(
                    f"[model] Keshda topilmadi ({type(cache_exc).__name__}); "
                    "Hugging Face'dan yuklanmoqda...",
                    flush=True,
                )
                model_path = download_model(repo_id, local_files_only=False)
                local_only = True

            model = WhisperModel(
                model_path,
                device="cpu",
                compute_type="int8",
                cpu_threads=cpu_threads,
                num_workers=1,
                local_files_only=local_only,
            )
            return model_name, repo_id, model, str(model_path)
        except Exception as exc:  # try the next candidate
            message = f"{model_name}: {type(exc).__name__}: {exc}"
            errors.append(message)
            print(f"[model] {model_name} yuklanmadi: {message}", flush=True)

    raise SystemExit(
        "Hech qanday model yuklanmadi:\n  " + "\n  ".join(errors)
    )


def transcribe_audio(
    audio_path: Path,
    language: str,
    requested_model: str,
    cpu_threads: int,
) -> tuple[dict[str, Any], list[dict[str, Any]]]:
    if not audio_path.is_file():
        raise SystemExit(f"Audio fayl topilmadi: {audio_path}")

    model_name, repo_id, model, model_path = load_model(
        requested_model=requested_model,
        cpu_threads=cpu_threads,
    )

    print(
        f"[transcribe] Boshlanmoqda: {audio_path} | til={language} | "
        f"device=cpu | compute_type=int8 | cpu_threads={cpu_threads}",
        flush=True,
    )
    started = time.perf_counter()

    segments_iter, info = model.transcribe(
        str(audio_path),
        language=language,
        task="transcribe",
        beam_size=5,
        word_timestamps=True,
        vad_filter=False,
        # Keep each 30-second window independent. Carrying the previous text
        # as a prompt makes turbo prone to long-form loops that skip speech.
        condition_on_previous_text=False,
        log_progress=False,
    )

    duration_exact = float(info.duration)
    duration = round(duration_exact, 2)

    def clamp_time(value: float) -> float:
        value = min(max(float(value), 0.0), duration_exact)
        return round(value, 2)

    segments: list[dict[str, Any]] = []
    word_count = 0

    for raw_segment in segments_iter:
        start = clamp_time(raw_segment.start)
        end = max(start, clamp_time(raw_segment.end))

        words: list[dict[str, Any]] = []
        for raw_word in raw_segment.words or []:
            word_text = " ".join(str(raw_word.word).split())
            if not word_text:
                continue
            word_start = clamp_time(raw_word.start)
            word_end = max(word_start, clamp_time(raw_word.end))
            words.append(
                {
                    "word": word_text,
                    "start": word_start,
                    "end": word_end,
                    "probability": round(float(raw_word.probability), 4),
                }
            )

        # A token can collapse to zero length after rounding to centiseconds.
        # Give it the smallest 0.01 s slot beside it so animation code never
        # has to handle a zero-duration word.
        for index, word in enumerate(words):
            if word["end"] > word["start"]:
                continue
            prev_end = words[index - 1]["end"] if index > 0 else start
            next_start = (
                words[index + 1]["start"] if index + 1 < len(words) else end
            )
            if word["start"] - prev_end >= 0.01:
                word["start"] = round(word["start"] - 0.01, 2)
            elif next_start - word["end"] >= 0.01:
                word["end"] = round(word["end"] + 0.01, 2)
            elif word["end"] + 0.01 <= end:
                word["end"] = round(word["end"] + 0.01, 2)
            elif word["start"] - 0.01 >= start:
                word["start"] = round(word["start"] - 0.01, 2)

        text = " ".join(str(raw_segment.text).split())
        if not text and not words:
            continue
        if not text:
            text = " ".join(w["word"] for w in words)

        segment = {
            "id": len(segments),
            "start": start,
            "end": end,
            "text": text,
            "words": words,
        }
        segments.append(segment)
        word_count += len(words)

        print(
            f"[{segment['id']:03d}] "
            f"[{format_timestamp(start)} - {format_timestamp(end)}] {text}",
            flush=True,
        )

    elapsed = time.perf_counter() - started
    result: dict[str, Any] = {
        "audio_file": str(audio_path),
        "language": info.language or language,
        "language_probability": round(float(info.language_probability), 4),
        "model": model_name,
        "model_id": repo_id,
        "model_path": model_path,
        "device": "cpu",
        "compute_type": "int8",
        "duration": duration,
        "segment_count": len(segments),
        "word_count": word_count,
        "transcription_seconds": round(elapsed, 2),
        "segments": segments,
    }
    return result, segments


def build_transcript(segments: list[dict[str, Any]]) -> str:
    lines = []
    for segment in segments:
        start = format_timestamp(segment["start"])
        end = format_timestamp(segment["end"])
        text = " ".join(str(segment["text"]).split())
        lines.append(f"[{start} - {end}] {text}")
    return "\n".join(lines) + ("\n" if lines else "")


def write_text_atomic(path: Path, content: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp_path = path.with_name(path.name + ".tmp")
    with open(tmp_path, "w", encoding="utf-8", newline="\n") as handle:
        handle.write(content)
    os.replace(tmp_path, path)


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Audio faylni faster-whisper bilan so'z darajasida transkripsiya qilish."
    )
    parser.add_argument("--audio", type=Path, default=DEFAULT_AUDIO)
    parser.add_argument("--json", dest="json_path", type=Path, default=DEFAULT_JSON)
    parser.add_argument("--txt", dest="txt_path", type=Path, default=DEFAULT_TXT)
    parser.add_argument("--language", default="uz")
    parser.add_argument(
        "--model",
        choices=["auto", "turbo", "large-v3"],
        default="auto",
        help="auto: avval turbo, keyin large-v3",
    )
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
    audio_path = args.audio.expanduser().resolve()
    json_path = args.json_path.expanduser().resolve()
    txt_path = args.txt_path.expanduser().resolve()

    result, segments = transcribe_audio(
        audio_path=audio_path,
        language=args.language,
        requested_model=args.model,
        cpu_threads=max(1, args.cpu_threads),
    )

    write_text_atomic(
        json_path,
        json.dumps(result, ensure_ascii=False, indent=2) + "\n",
    )
    write_text_atomic(txt_path, build_transcript(segments))

    duration = result["duration"]
    print("=" * 64)
    print(f"Audio:        {audio_path}")
    print(f"Model:        {result['model']} ({result['model_id']})")
    print(f"Til:          {result['language']} (ehtimol: {result['language_probability']:.4f})")
    print(
        f"Davomiylik:   {duration:.2f} s "
        f"({format_timestamp(duration)}, {duration / 60:.2f} daqiqa)"
    )
    print(f"Segmentlar:   {result['segment_count']}")
    print(f"So'zlar:      {result['word_count']}")
    print(f"Transkripsiya:{result['transcription_seconds']:.2f} s")
    print(f"JSON:         {json_path}")
    print(f"Matn:         {txt_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
