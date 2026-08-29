# 🎙️ Paradox AI Voiceover & Audio Engine

Professional, studio-grade, and **100% commercially usable** AI Voiceover pipeline powered by Edge Neural Cloud TTS.

---

## ⚡ Key Highlights for Low-Spec / i3 Laptops
- **Zero Hardware Load**: Audio cloud servers par render hota hai (laptop hang ya heat up nahi hoga).
- **Super Fast**: 1 minute ka voiceover sirf 1-2 seconds me render hota hai.
- **100% Brand Consistency**: Fixed neural speaker models use hote hain — har video me voice 100% identical rahegi.
- **Auto Subtitle Sync**: Audio generate hone ke sath automatically `.srt` aur `.ass` captions ban jaate hain.

---

## 🎧 Previews (Aapke liye sample audios ready hain!)
Aap `previews/` folder me jakar in 8 sample audios ko play karke apni signature channel voice choose kar sakte hain:

| Preset ID | Style / Name | Best For | Preview File |
| :--- | :--- | :--- | :--- |
| `documentary_mystery` | Deep Documentary | History, Crime, Science, Mysteries | `previews/documentary_mystery.mp3` |
| `storytelling_casual` | Casual Explainer | YouTube Standard, Life Advice, Stories | `previews/storytelling_casual.mp3` |
| `tech_explainer` | Crisp Tech & AI | Tech Reviews, Tutorials, AI | `previews/tech_explainer.mp3` |
| `viral_shorts_male` | High-Energy Shorts | Shorts, Reels, High-Retention Hooks | `previews/viral_shorts_male.mp3` |
| `luxury_british_male` | Luxury British | Luxury Lifestyle, Cars, Documentaries | `previews/luxury_british_male.mp3` |
| `professional_female`| Polished Female | Tutorials, EdTech, Self-Care | `previews/professional_female.mp3` |
| `storytelling_female`  | Narrative Female | Case Studies, Psychology, Stories | `previews/storytelling_female.mp3` |
| `finance_business_male`| Finance & Business | Stock Market, Investing, Business | `previews/finance_business_male.mp3` |

---

## 🚀 Usage Guide

### 1. Direct Command Line Text Se Generate Karna:
```bash
# Apne pasandeeda preset ke sath
py voiceover_generator.py -p documentary_mystery -t "Welcome to today's video. In this episode we uncover the truth."

# Fast Shorts ke liye
py voiceover_generator.py -p viral_shorts_male -t "Stop scrolling! Here are 3 AI tools that will blow your mind."
```

### 2. Script File (`.txt`) Se Generate Karna:
```bash
py voiceover_generator.py -p tech_explainer -f "my_youtube_script.txt" -o "output/final_voice.mp3"
```

### 3. Interactive Mode (Bina kisi command ke direct run karein):
```bash
py voiceover_generator.py
```
Isme aapse console me script paste karne ka option aayega.

---

## 🎨 Subtitles Ke Sath Connect Karna:
Jab aap voiceover generate karte hain, to sath me `.srt` file bhi ban jaati hai. Aap use seedhe viral animated captions me convert kar sakte hain:
```bash
py ../02_Subtitles_and_Captions/subtitle_styler.py -i output/voiceover_tech_explainer.srt -o output/viral_captions.ass
```
