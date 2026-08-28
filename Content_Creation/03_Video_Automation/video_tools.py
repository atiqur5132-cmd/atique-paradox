"""
=============================================================================
🎬 PARADOX VIDEO AUTOMATION UTILITY
=============================================================================
Quick CLI utility for video processing tasks (audio extraction, aspect ratio
conversion, video trimming, and batch FFmpeg command generation).
"""

import sys
import os
import argparse
import subprocess
from pathlib import Path

# Ensure UTF-8 output on Windows console
if sys.platform == "win32":
    try:
        sys.stdout.reconfigure(encoding="utf-8")
        sys.stderr.reconfigure(encoding="utf-8")
    except Exception:
        pass

def check_ffmpeg():
    """Checks if FFmpeg is accessible on PATH"""
    try:
        result = subprocess.run(["ffmpeg", "-version"], capture_output=True, text=True)
        return result.returncode == 0
    except FileNotFoundError:
        return False

def print_banner():
    print("=" * 60)
    print("⚡ PARADOX VIDEO AUTOMATION STUDIO ⚡")
    print("=" * 60)

def generate_ffmpeg_commands(input_video, output_name="output"):
    """
    Generates ready-to-run FFmpeg recipes for common creator workflows.
    """
    p = Path(input_video)
    name = p.stem
    ext = p.suffix or ".mp4"

    recipes = {
        "1. Extract Crisp Audio (WAV for Whisper Transcription)": 
            f'ffmpeg -i "{input_video}" -vn -acodec pcm_s16le -ar 16000 -ac 1 "{name}_audio.wav"',
        
        "2. Convert 16:9 Landscape to 9:16 Vertical Reel (Blurred Background)":
            f'ffmpeg -i "{input_video}" -lavfi "[0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=luma_radius=min(h\\,w)/20:luma_power=1[bg];[0:v]scale=1080:1920:force_original_aspect_ratio=decrease[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2" -c:a copy "{name}_reel_9x16.mp4"',

        "3. Fast Trim Video (e.g. from 00:05 to 00:30 without re-encoding)":
            f'ffmpeg -ss 00:00:05 -to 00:00:30 -i "{input_video}" -c copy "{name}_trimmed.mp4"',

        "4. Compress Video for Discord / Web (High Quality 1080p CRF 23)":
            f'ffmpeg -i "{input_video}" -vcodec libx264 -crf 23 -preset slow -acodec aac -b:a 128k "{name}_compressed.mp4"',

        "5. Burn Styled Subtitles (.ass)":
            f'ffmpeg -i "{input_video}" -vf "ass=subtitles.ass" "{name}_burned.mp4"'
    }

    print(f"\n🎥 Generated Production FFmpeg Commands for: '{input_video}'\n")
    for title, cmd in recipes.items():
        print(f"👉 {title}:")
        print(f"   {cmd}\n")

def main():
    print_banner()
    parser = argparse.ArgumentParser(description="Paradox Video Automation Tools")
    parser.add_argument("--input", "-i", help="Path to video file")
    parser.add_argument("--recipes", "-r", action="store_true", help="Generate all FFmpeg creator recipes for this video")
    
    args = parser.parse_args()

    ffmpeg_available = check_ffmpeg()
    if not ffmpeg_available:
        print("💡 Note: FFmpeg binary is not directly on system PATH.")
        print("   You can download FFmpeg from gyan.dev/ffmpeg or use Winget (`winget install Gyan.FFmpeg`).")
        print("   Meanwhile, you can generate all exact production recipes below!\n")

    if args.input:
        generate_ffmpeg_commands(args.input)
    else:
        generate_ffmpeg_commands("my_video.mp4")

if __name__ == "__main__":
    main()
