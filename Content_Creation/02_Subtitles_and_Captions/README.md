# 💬 Subtitles & Captions Hub

Yeh toolkit aapke videos ke liye **Alex Hormozi & Ali Abdaal style high-retention animated subtitles** generate karta hai.

---

## ⚡ Features:
- Word-by-word active yellow/cyan highlight.
- Bold uppercase typography with black shadow/stroke for maximum readability on mobile.
- Support for **9:16 Reels/Shorts/TikTok** and **16:9 YouTube**.
- Exports directly to `.ass` (Advanced SubStation Alpha) and `.srt`.

---

## 🚀 How to Run:

### 1. Test Demo Subtitle:
```bash
py subtitle_styler.py --demo
```

### 2. Convert Any SRT to Viral Animated `.ass`:
```bash
# For 9:16 Vertical Reels / Shorts
py subtitle_styler.py -i my_transcription.srt -r 9:16

# For 16:9 Horizontal YouTube Videos
py subtitle_styler.py -i my_transcription.srt -r 16:9
```

### 3. Burn Subtitles into Video using FFmpeg or CapCut / Premiere:
```bash
ffmpeg -i video.mp4 -vf "ass=my_transcription.ass" output_subtitled.mp4
```
*(Ya phir `.ass` file ko seedha DaVinci Resolve / Premiere Pro mein import karein).*
