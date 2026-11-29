"""Prepare the reusable silent illustration for Studio from the approved CapCut overlay."""
from pathlib import Path
import subprocess
import tempfile

root = Path(__file__).resolve().parents[4]
source = root / "renders/011-websocket/clips/p05-a02-clawd-placard.mov"
target = root / "apps/remotion/public/generated/011-websocket/interview-clawd/clawd.mp4"

if __name__ == "__main__":
    target.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=target.parent) as tmp:
        staged = Path(tmp) / "clawd.mp4"
        subprocess.run([
            "ffmpeg", "-nostdin", "-v", "error", "-f", "lavfi", "-i",
            "color=c=0x090B0F:s=1408x1080:r=30", "-i", str(source), "-filter_complex",
            "[1:v]crop=1408:1080:0:210,format=rgba[hero];"
            "[0:v][hero]overlay=alpha=premultiplied:shortest=1,scale=880:676,setsar=1,format=yuv420p",
            "-an", "-c:v", "libx264", "-crf", "16", "-preset", "veryfast", "-g", "30",
            "-movflags", "+faststart", str(staged),
        ], check=True)
        staged.replace(target)
