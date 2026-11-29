"""Build Studio camera inserts from the video and microphone edits in a CapCut draft."""
import argparse
import json
from pathlib import Path
import subprocess
import tempfile

FPS = 30
EPISODE = Path(__file__).resolve().parents[2]
DESTINATION = EPISODE.parents[1] / "apps/remotion/public/generated" / EPISODE.name


def frame(us):
    return round(us * FPS / 1_000_000)


def run(args):
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", *args], check=True)


def track_ranges(project, kind, materials):
    track = next(track for track in project["tracks"] if track["type"] == kind)
    result = []
    for segment in track["segments"]:
        timeline = segment["target_timerange"]
        material = materials[segment["material_id"]]
        start = frame(timeline["start"])
        end = frame(timeline["start"] + timeline["duration"])
        result.append((start, end, segment["source_timerange"]["start"], material["path"], segment["speed"]))
    return result


def input_at(track, at, until):
    start, _, source_us, path, speed = next(span for span in track if span[0] <= at < span[1] and until <= span[1])
    if speed != 1:
        raise ValueError(f"Expected normal speed in source {path}")
    return ["-ss", f"{source_us/1_000_000 + (at-start)/FPS:.6f}", "-i", path]


def prepare(edit, camera, voice):
    output = DESTINATION / edit["slug"] / "presenter-portrait.mp4"
    output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=output.parent) as temporary:
        work = Path(temporary)
        manifest = []
        for cut in edit["cuts"]:
            first = round(cut["fromMs"] * FPS / 1000)
            last = round(cut["toMs"] * FPS / 1000)
            edges = {first, last}
            edges.update(s[0] for s in camera + voice if first < s[0] < last)
            points = sorted(edges)
            for start, end in zip(points, points[1:]):
                frames = end-start
                name = f"part-{len(manifest)}.mov"
                filters = ("[0:v]crop=1836:1632:1910:380,scale=1440:1280:out_color_matrix=bt709:"
                           "out_primaries=bt709:out_transfer=bt709:flags=lanczos,format=yuv420p,"
                           f"eq=brightness=-0.035:gamma=0.94,setsar=1,trim=end_frame={frames},setpts=PTS-STARTPTS[v];"
                           f"[1:a]aresample=48000,atrim=end_sample={frames*1600},asetpts=PTS-STARTPTS,"
                           f"afade=t=in:d=0.004,afade=t=out:st={frames/FPS-.005:.6f}:d=0.005[a]")
                run([*input_at(camera,start,end),*input_at(voice,start,end),"-filter_complex",filters,
                     "-map","[v]","-map","[a]","-color_primaries","bt709","-color_trc","bt709","-colorspace","bt709",
                     "-c:v","libx264","-threads","4","-preset","veryfast","-crf","16","-g","30",
                     "-c:a","pcm_s16le",str(work/name)])
                manifest.append(f"file '{name}'\nduration {frames/FPS:.9f}\n")
        (work/"parts.txt").write_text("".join(manifest))
        product = work / "insert.mp4"
        run(["-f","concat","-safe","0","-i",str(work/"parts.txt"),"-c:v","copy","-c:a","aac","-b:a","256k",
             "-movflags","+faststart",str(product)])
        product.replace(output)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("draft", type=Path)
    parser.add_argument("edits", nargs="+", type=Path)
    args = parser.parse_args()
    project = json.loads(args.draft.read_text())
    materials = {item["id"]:item for group in project["materials"].values() if isinstance(group,list)
                 for item in group if isinstance(item,dict) and "id" in item}
    camera = track_ranges(project, "video", materials)
    voice = track_ranges(project, "audio", materials)
    for path in args.edits:
        edit = json.loads(path.read_text())
        prepare(edit, camera, voice)
        print(edit["slug"],flush=True)
