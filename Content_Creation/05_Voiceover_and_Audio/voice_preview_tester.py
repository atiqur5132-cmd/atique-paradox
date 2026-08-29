"""
=============================================================================
🎧 PARADOX VOICE PREVIEW TESTER
=============================================================================
Generates 5-second sample audio files for all 8 YouTube channel presets
so you can listen and pick your channel's permanent signature voice!
=============================================================================
"""

import sys
import json
import asyncio
from pathlib import Path

# Ensure UTF-8 output on Windows console
if sys.platform == "win32":
    try:
        sys.stdout.reconfigure(encoding="utf-8")
        sys.stderr.reconfigure(encoding="utf-8")
    except Exception:
        pass

import edge_tts

SCRIPT_DIR = Path(__file__).resolve().parent
PRESETS_FILE = SCRIPT_DIR / "voice_presets.json"
PREVIEWS_DIR = SCRIPT_DIR / "previews"

SAMPLE_TEXTS = {
    "documentary_mystery": "In the darkest depths of the ocean, mysteries lie waiting that science still cannot explain.",
    "storytelling_casual": "Imagine waking up one day and realizing that everything you thought you knew about productivity was wrong.",
    "tech_explainer": "Artificial intelligence is not replacing developers, it's turning single developers into ten-person engineering teams.",
    "viral_shorts_male": "Stop scrolling! Here are three psychological tricks that billionaires use every single morning.",
    "luxury_british_male": "Crafted with relentless precision, this is more than just an automobile. It is a masterpiece of timeless design.",
    "professional_female": "Welcome back to the channel. Today we're breaking down five proven habits for sustainable mental clarity.",
    "storytelling_female": "She walked into the abandoned library, unaware that the secret diary on the desk would change her life forever.",
    "finance_business_male": "If you invested just one hundred dollars every month into this index fund, here is what happens in twenty years."
}

async def generate_single_preview(key, preset_data):
    voice = preset_data.get("voice")
    rate = preset_data.get("rate", "+0%")
    pitch = preset_data.get("pitch", "+0Hz")
    volume = preset_data.get("volume", "+0%")
    name = preset_data.get("name")
    
    sample_text = SAMPLE_TEXTS.get(key, f"Hello, this is a sample preview for {name}.")
    out_file = PREVIEWS_DIR / f"{key}.mp3"

    print(f"🎙️ Generating preview: [{key}] ({name})...")
    
    communicate = edge_tts.Communicate(
        text=sample_text,
        voice=voice,
        rate=rate,
        pitch=pitch,
        volume=volume
    )
    await communicate.save(str(out_file))

async def main():
    if not PRESETS_FILE.exists():
        print("❌ Error: voice_presets.json not found!")
        return

    with open(PRESETS_FILE, "r", encoding="utf-8") as f:
        config = json.load(f)

    presets = config.get("presets", {})
    PREVIEWS_DIR.mkdir(parents=True, exist_ok=True)

    print("\n" + "=" * 70)
    print("🎧 GENERATING VOICE SAMPLES FOR ALL PRESETS...")
    print("=" * 70)

    tasks = [generate_single_preview(k, v) for k, v in presets.items()]
    await asyncio.gather(*tasks)

    print("\n" + "=" * 70)
    print(f"✨ ALL PREVIEWS READY IN: {PREVIEWS_DIR}")
    print("👉 Aap in audio files ko play karke apni favorite channel voice sun sakte hain:")
    for key, p in presets.items():
        file_path = PREVIEWS_DIR / f"{key}.mp3"
        print(f"   • {p['name']:<35} -> previews/{key}.mp3")
    print("=" * 70 + "\n")

if __name__ == "__main__":
    asyncio.run(main())
