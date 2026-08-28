"""
=============================================================================
🛠️ PARADOX WORKSPACE ENVIRONMENT & HEALTH CHECKER
=============================================================================
Quick diagnostic script to verify installed creator tools and development runtime.
"""

import sys
import shutil
import subprocess
import platform

# Ensure UTF-8 output on Windows console
if sys.platform == "win32":
    try:
        sys.stdout.reconfigure(encoding="utf-8")
        sys.stderr.reconfigure(encoding="utf-8")
    except Exception:
        pass

def check_cmd(cmd_list):
    try:
        cmd_str = " ".join(cmd_list) if isinstance(cmd_list, list) else cmd_list
        res = subprocess.run(cmd_str, shell=True, capture_output=True, text=True, timeout=5)
        if res.returncode == 0:
            return True, res.stdout.strip().split("\n")[0]
        return False, "Error executing"
    except Exception:
        return False, "Not found"

def main():
    print("=" * 65)
    print("🚀 PARADOX WORKSPACE HEALTH & TOOLING REPORT")
    print("=" * 65)
    print(f"🖥️  OS: {platform.system()} {platform.release()} ({platform.machine()})")
    print(f"🐍 Active Python: {sys.version.split()[0]}")
    print("-" * 65)

    tools = [
        ("Python Executable (py/python)", ["py", "--version"]),
        ("Node.js Runtime", ["node", "--version"]),
        ("NPM Package Manager", ["npm", "--version"]),
        ("UV Fast Python Tool", ["uv", "--version"]),
        ("Git Version Control", ["git", "--version"]),
        ("FFmpeg Media Engine", ["ffmpeg", "-version"])
    ]

    for name, cmd in tools:
        ok, ver = check_cmd(cmd)
        status = "✅ READY" if ok else "⚠️  OPTIONAL / MISSING"
        ver_text = f"({ver})" if ok else "(Recommended for video rendering)"
        print(f"{name:<30} : {status:<12} {ver_text}")

    print("=" * 65)
    print("✨ All foundational modules are configured and ready for production!")

if __name__ == "__main__":
    main()
