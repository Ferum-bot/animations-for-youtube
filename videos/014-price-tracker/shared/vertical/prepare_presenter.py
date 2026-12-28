"""Recreate only the Studio presenter media from the original camera and final audio."""
import json
import subprocess
import sys
from tempfile import TemporaryDirectory
from pathlib import Path

EPISODE = Path(__file__).resolve().parents[2]
GENERATED = EPISODE.parents[1] / 'apps/remotion/public/generated' / EPISODE.name
FPS = 30


def build(cuts_path: Path, camera: Path, master: Path) -> None:
    cuts = json.loads(cuts_path.read_text())
    output = GENERATED / cuts_path.parent.name.split('-', 2)[2] / 'presenter.mp4'
    output.parent.mkdir(exist_ok=True, parents=True)
    inputs, filters, streams = [], [], []
    for index, cut in enumerate(cuts):
        frames = round(cut['lengthMs'] * FPS / 1000)
        duration = frames / FPS
        for media, start in [(camera, cut['cameraMs']), (master, cut['timelineMs'])]:
            inputs.extend(['-ss', str(start / 1000), '-t', str(duration + 0.15),
                           '-threads', '2', '-i', str(media)])
        filters.extend([
            f'[{2*index}:v]fps={FPS},trim=end_frame={frames},setpts=PTS-STARTPTS,'
            f'crop=1280:856:268:200,setsar=1[v{index}]',
            f'[{2*index+1}:a]aresample=48000,atrim=end_sample={frames*1600},asetpts=PTS-STARTPTS,'
            f'afade=t=in:d=0.005,afade=t=out:st={duration-0.007}:d=0.007[a{index}]',
        ])
        streams.append(f'[v{index}][a{index}]')
    filters.append(''.join(streams) + f'concat=n={len(cuts)}:v=1:a=1[v][a]')
    # Studio may be playing the previous take while this one is being prepared.
    with TemporaryDirectory(dir=output.parent) as temp:
        prepared = Path(temp) / output.name
        subprocess.run(['ffmpeg', '-v', 'error', '-nostdin', '-y', *inputs,
                        '-filter_complex', ';'.join(filters), '-map', '[v]', '-map', '[a]',
                        '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '16', '-threads', '6',
                        '-g', '30', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k',
                        '-movflags', '+faststart', str(prepared)], check=True)
        prepared.replace(output)
    print(output, flush=True)


if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit('Usage: prepare_presenter.py CAMERA.mp4 FINAL.mov')
    for path in sorted(EPISODE.glob('tracker-shorts/*/cuts.json')):
        build(path, Path(sys.argv[1]), Path(sys.argv[2]))
