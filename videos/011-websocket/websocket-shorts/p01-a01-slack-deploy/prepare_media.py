"""Prepare only the synchronized presenter insert from the CapCut 1127 source tracks."""
import argparse
import json
import subprocess
from pathlib import Path

FPS = 30
START = 2570  # master 01:25 + 20 frames
FRAMES = 846
ROOT = Path(__file__).resolve().parents[4]
OUTPUT = ROOT / "apps/remotion/public/generated/011-websocket/slack-deploy/presenter-portrait.mp4"


def source_at_cut(project, kind, materials):
    for track in project["tracks"]:
        if track["type"] != kind:
            continue
        for segment in track["segments"]:
            target = segment["target_timerange"]
            start_us = START * 1_000_000 / FPS
            end_us = (START + FRAMES) * 1_000_000 / FPS
            if target["start"] <= start_us and end_us <= target["start"] + target["duration"]:
                media = materials[segment["material_id"]]
                if segment["speed"] != 1:
                    raise ValueError("Expected the original camera and microphone at normal speed")
                offset = start_us - target["start"] + segment["source_timerange"]["start"]
                return ["-ss", f"{offset / 1_000_000:.6f}", "-i", media["path"]]
    raise ValueError(f"No continuous {kind} track at the selected cut")


def prepare(draft):
    project = json.loads(draft.read_text())
    materials = {item["id"]: item for group in project["materials"].values()
                 if isinstance(group, list) for item in group if isinstance(item, dict) and "id" in item}
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    # Crop the right-side presenter from the original iPhone HLG picture before downsampling.
    vf = ("crop=1836:1632:1910:380,scale=1440:1280:out_color_matrix=bt709:"
          "out_primaries=bt709:out_transfer=bt709:flags=lanczos,format=yuv420p,"
          "eq=brightness=-0.035:gamma=0.94,setsar=1")
    temporary = OUTPUT.with_suffix(".part.mp4")
    try:
        subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y",
                        *source_at_cut(project, "video", materials), *source_at_cut(project, "audio", materials),
                        "-t", str(FRAMES / FPS), "-map", "0:v:0", "-map", "1:a:0", "-vf", vf,
                        "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709",
                        "-c:v", "libx264", "-preset", "veryfast", "-threads", "6", "-crf", "16", "-g", "30",
                        "-c:a", "aac", "-b:a", "256k", "-ar", "48000", "-movflags", "+faststart", str(temporary)],
                       check=True)
        temporary.replace(OUTPUT)
    finally:
        temporary.unlink(missing_ok=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("draft", type=Path)
    prepare(parser.parse_args().draft)
