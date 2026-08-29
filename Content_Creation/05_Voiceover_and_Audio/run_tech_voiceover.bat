@echo off
title Paradox Tech Voiceover Generator
echo ======================================================================
echo 🎙️ PARADOX TECH EXPLAINER VOICEOVER GENERATOR
echo ======================================================================
echo Processing 'input_script.txt' with Signature Tech Explainer Voice...
echo.

py voiceover_generator.py -f input_script.txt -c

echo.
echo ======================================================================
echo ✨ Done! Files saved in 'output/' folder:
echo    1. voiceover_tech_explainer.mp3 (Studio Audio)
echo    2. voiceover_tech_explainer.srt (Subtitles)
echo    3. voiceover_tech_explainer.ass (Viral Hormozi Captions)
echo ======================================================================
pause
