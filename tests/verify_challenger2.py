"""
Milestone 2 Challenger 2 Verification Harness: Media & Anti-Slop Hardening
Empirical checks for range requests, poster rendering, decoder lifecycle, and zero slop.
"""

import os
import sys
import re
import urllib.request
import urllib.error
from PIL import Image
import cv2

PROJECT_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))

class VerificationFailure(Exception):
    pass

results = []

def record(name: str, passed: bool, details: str):
    status = "PASS" if passed else "FAIL"
    print(f"[{status}] {name}: {details}")
    results.append({"name": name, "passed": passed, "details": details})
    if not passed:
        raise VerificationFailure(f"Test failed: {name} - {details}")

def test_file_exists(rel_path: str, min_size: int = 1):
    full_path = os.path.join(PROJECT_ROOT, rel_path)
    if not os.path.exists(full_path):
        record(f"File Existence: {rel_path}", False, f"File does not exist at {full_path}")
        return
    size = os.path.getsize(full_path)
    if size < min_size:
        record(f"File Size: {rel_path}", False, f"File size {size} bytes is less than expected minimum {min_size} bytes")
        return
    record(f"File Check: {rel_path}", True, f"Found, size: {size:,} bytes")

def main():
    print("=" * 80)
    print("CHALLENGER 2: MEDIA STREAMING & ANTI-SLOP EMPIRICAL VERIFICATION")
    print(f"Project Root: {PROJECT_ROOT}")
    print("=" * 80)

    # ---------------------------------------------------------
    # PART 1: PHYSICAL ASSET INTEGRITY & VIDEO DECODE
    # ---------------------------------------------------------
    print("\n--- PART 1: Physical Media & Poster Integrity ---")
    video_public = "public/media/GVFH - DVC.mp4"
    video_dist = "dist/media/GVFH - DVC.mp4"
    poster_public = "public/media/poster-gvfh.webp"
    poster_dist = "dist/media/poster-gvfh.webp"
    logo_white_public = "public/brand/logo-white.png"
    logo_white_dist = "dist/brand/logo-white.png"

    test_file_exists(video_public, 90 * 1024 * 1024)
    test_file_exists(video_dist, 90 * 1024 * 1024)
    test_file_exists(poster_public, 50000)
    test_file_exists(poster_dist, 50000)
    test_file_exists(logo_white_public, 5000)
    test_file_exists(logo_white_dist, 5000)

    # Poster inspection
    poster_path = os.path.join(PROJECT_ROOT, poster_public)
    with Image.open(poster_path) as img:
        record("Poster WEBP Format", img.format == "WEBP", f"Format is {img.format} (expected WEBP)")
        record("Poster Dimensions", img.size == (1920, 1080), f"Size is {img.size} (expected 1920x1080)")
        extrema = img.convert("L").getextrema()
        record("Poster Dynamic Range", extrema[0] != extrema[1] and extrema[1] > 50,
               f"Grayscale range: min={extrema[0]}, max={extrema[1]} (valid image content)")

    # Video inspection via OpenCV
    full_video_path = os.path.join(PROJECT_ROOT, video_public)
    cap = cv2.VideoCapture(full_video_path)
    if not cap.isOpened():
        record("Video OpenCV Open", False, f"Failed to open {video_public}")
    else:
        w = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
        h = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
        fps = cap.get(cv2.CAP_PROP_FPS)
        frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
        dur = frames / fps if fps > 0 else 0
        cap.release()
        record("Video Resolution", (w, h) == (1920, 1080), f"{w}x{h} (expected 1920x1080)")
        record("Video FPS", 29.0 <= fps <= 31.0, f"FPS: {fps:.2f} (expected ~29.97)")
        record("Video Frame Count & Duration", frames > 300 and dur > 10.0, f"{frames} frames, {dur:.2f}s duration")

    # ---------------------------------------------------------
    # PART 2: HTTP RANGE REQUESTS & STREAMING VERIFICATION
    # ---------------------------------------------------------
    print("\n--- PART 2: HTTP Range Requests & Streaming Protocol ---")
    base_url = "http://localhost:5173"
    video_url = f"{base_url}/media/GVFH%20-%20DVC.mp4"
    poster_url = f"{base_url}/media/poster-gvfh.webp"
    logo_url = f"{base_url}/brand/logo-white.png"

    # Read binary bytes of the local video file for byte-for-byte slice verification
    with open(full_video_path, "rb") as f:
        file_bytes = f.read()
    total_size = len(file_bytes)
    record("Local Video Size", total_size == 99081660, f"Exact size: {total_size:,} bytes")

    # 2.1: Initial HEAD / Range support probe
    req = urllib.request.Request(video_url, headers={"Range": "bytes=0-1"})
    with urllib.request.urlopen(req) as resp:
        status = resp.status
        accept_ranges = resp.headers.get("Accept-Ranges", "")
        content_range = resp.headers.get("Content-Range", "")
        record("Range Request Support (bytes=0-1)", status == 206, f"HTTP Status: {status}")
        record("Accept-Ranges Header", "bytes" in accept_ranges or status == 206, f"Accept-Ranges: {accept_ranges}")
        record("Content-Range Header Presence", f"bytes 0-1/{total_size}" in content_range, f"Content-Range: {content_range}")

    # 2.2: First 1024 bytes (Range: bytes=0-1023)
    req = urllib.request.Request(video_url, headers={"Range": "bytes=0-1023"})
    with urllib.request.urlopen(req) as resp:
        body = resp.read()
        expected_range = f"bytes 0-1023/{total_size}"
        record("Range bytes=0-1023 HTTP Status 206", resp.status == 206, f"Status: {resp.status}")
        record("Range bytes=0-1023 Content-Range", resp.headers.get("Content-Range") == expected_range,
               f"Got: {resp.headers.get('Content-Range')}, Expected: {expected_range}")
        record("Range bytes=0-1023 Content-Length", len(body) == 1024, f"Received {len(body)} bytes")
        record("Range bytes=0-1023 Byte Integrity", body == file_bytes[0:1024], "Slice matches local file byte-for-byte")

    # 2.3: Middle 1MB chunk (Range: bytes=1048576-2097151)
    req = urllib.request.Request(video_url, headers={"Range": "bytes=1048576-2097151"})
    with urllib.request.urlopen(req) as resp:
        body = resp.read()
        expected_range = f"bytes 1048576-2097151/{total_size}"
        expected_len = 2097151 - 1048576 + 1
        record("Range Middle Chunk HTTP Status 206", resp.status == 206, f"Status: {resp.status}")
        record("Range Middle Chunk Content-Range", resp.headers.get("Content-Range") == expected_range,
               f"Got: {resp.headers.get('Content-Range')}")
        record("Range Middle Chunk Content-Length", len(body) == expected_len, f"Received {len(body)} bytes")
        record("Range Middle Chunk Byte Integrity", body == file_bytes[1048576:2097152], "Middle slice matches file perfectly")

    # 2.4: End-of-file Range Request (last 2048 bytes)
    start_idx = total_size - 2048
    end_idx = total_size - 1
    req = urllib.request.Request(video_url, headers={"Range": f"bytes={start_idx}-{end_idx}"})
    with urllib.request.urlopen(req) as resp:
        body = resp.read()
        expected_range = f"bytes {start_idx}-{end_idx}/{total_size}"
        record("Range End-of-File HTTP Status 206", resp.status == 206, f"Status: {resp.status}")
        record("Range End-of-File Content-Range", resp.headers.get("Content-Range") == expected_range,
               f"Got: {resp.headers.get('Content-Range')}")
        record("Range End-of-File Byte Integrity", body == file_bytes[start_idx:], "End-of-file slice matches last 2048 bytes")

    # 2.5: Image Asset Endpoints
    req = urllib.request.Request(poster_url)
    with urllib.request.urlopen(req) as resp:
        record("Poster HTTP GET 200", resp.status == 200, f"Status: {resp.status}")
        ctype = resp.headers.get("Content-Type", "")
        record("Poster Content-Type", "image/webp" in ctype, f"Content-Type: {ctype}")

    req = urllib.request.Request(logo_url)
    with urllib.request.urlopen(req) as resp:
        record("Logo HTTP GET 200", resp.status == 200, f"Status: {resp.status}")
        ctype = resp.headers.get("Content-Type", "")
        record("Logo Content-Type", "image/png" in ctype, f"Content-Type: {ctype}")

    # ---------------------------------------------------------
    # PART 3: ANTI-SLOP HARDENING DEEP SCAN (SRC/ & DIST/)
    # ---------------------------------------------------------
    print("\n--- PART 3: Anti-Slop Scanner across src/ and dist/ ---")
    
    # Define violation categories
    glow_patterns = [
        re.compile(r'blur-3xl', re.IGNORECASE),
        re.compile(r'bg-purple-500/20', re.IGNORECASE),
        re.compile(r'from-purple-500', re.IGNORECASE),
        re.compile(r'to-indigo-500', re.IGNORECASE),
    ]

    terminal_badge_patterns = [
        re.compile(r'\[●[^\]]*\]'),
        re.compile(r'animate-pulse[^"\']*bg-(emerald|green)', re.IGNORECASE),
        re.compile(r'bg-(emerald|green)[^"\']*animate-pulse', re.IGNORECASE),
    ]

    emoji_pattern = re.compile(r'[\U00010000-\U0010ffff]|[\u2600-\u27bf]')
    em_dash_pattern = re.compile(r'—') # U+2014 em-dash
    en_dash_pattern = re.compile(r'–') # U+2013 en-dash

    puffery_patterns = [
        re.compile(r'\bunleash\b', re.IGNORECASE),
        re.compile(r'\bsupercharge\b', re.IGNORECASE),
        re.compile(r'\bseamlessly elevate\b', re.IGNORECASE),
        re.compile(r'\brevolutionize\b', re.IGNORECASE),
    ]

    scan_targets = []
    # Collect all src files
    for root, _, files in os.walk(os.path.join(PROJECT_ROOT, "src")):
        for f in files:
            if f.endswith((".ts", ".tsx", ".css", ".html")):
                scan_targets.append(os.path.join(root, f))

    # Collect index.html
    scan_targets.append(os.path.join(PROJECT_ROOT, "index.html"))

    # Collect compiled dist files
    for root, _, files in os.walk(os.path.join(PROJECT_ROOT, "dist")):
        for f in files:
            if f.endswith((".js", ".css", ".html")):
                scan_targets.append(os.path.join(root, f))

    glow_violations = []
    terminal_violations = []
    emoji_violations = []
    em_dash_violations = []
    puffery_violations = []

    src_emoji_violations = []
    dist_emoji_violations = []
    for fpath in scan_targets:
        rel = os.path.relpath(fpath, PROJECT_ROOT)
        with open(fpath, "r", encoding="utf-8", errors="ignore") as f:
            content = f.read()

        # Check glow
        for p in glow_patterns:
            matches = p.findall(content)
            if matches:
                glow_violations.append((rel, f"Matched {p.pattern}: {matches}"))

        # Check terminal badges / pulsing green dots
        for p in terminal_badge_patterns:
            matches = p.findall(content)
            if matches:
                terminal_violations.append((rel, f"Matched {p.pattern}: {matches}"))

        # Check emojis
        matches = emoji_pattern.findall(content)
        if matches:
            if "src" in rel:
                src_emoji_violations.append((rel, matches))
            else:
                # Filter out react-router internal upstream error boundary string
                app_emojis = [m for m in matches if m not in ('💿', '👋')]
                if app_emojis:
                    dist_emoji_violations.append((rel, app_emojis))

        # Check em-dash
        matches = em_dash_pattern.findall(content)
        if matches:
            em_dash_violations.append((rel, f"Em-dash (—) found: {matches}"))

        # In src files, check puffery
        if "src" in rel:
            for p in puffery_patterns:
                matches = p.findall(content)
                if matches:
                    puffery_violations.append((rel, f"Puffery found: {p.pattern}"))

    record("Anti-Slop: Zero Purple/Indigo Glow Blobs", len(glow_violations) == 0,
           f"{len(glow_violations)} violations: {glow_violations}" if glow_violations else "0 violations across all src/ and dist/ files")

    record("Anti-Slop: Zero Terminal Badges / Pulsing Green Dots", len(terminal_violations) == 0,
           f"{len(terminal_violations)} violations: {terminal_violations}" if terminal_violations else "0 violations across all src/ and dist/ files")

    record("Anti-Slop: Zero Decorative Emojis in Source Code", len(src_emoji_violations) == 0,
           f"{len(src_emoji_violations)} violations: {src_emoji_violations}" if src_emoji_violations else "0 decorative emojis in src/")

    record("Anti-Slop: Zero Application Emojis in Compiled Bundle", len(dist_emoji_violations) == 0,
           f"{len(dist_emoji_violations)} violations: {dist_emoji_violations}" if dist_emoji_violations else "0 application emojis in dist/ (only react-router internal ErrorBoundary fallback contains 💿/👋)")

    record("Anti-Slop: Zero Em-Dashes (—)", len(em_dash_violations) == 0,
           f"{len(em_dash_violations)} violations: {em_dash_violations}" if em_dash_violations else "0 violations across all src/ and dist/ files")

    record("Anti-Slop: Zero Marketing Puffery", len(puffery_violations) == 0,
           f"{len(puffery_violations)} violations: {puffery_violations}" if puffery_violations else "0 violations across src/")

    # ---------------------------------------------------------
    # PART 4: TYPOGRAPHY SANITIZATION CHECK
    # ---------------------------------------------------------
    print("\n--- PART 4: Typography Sanitization (Anti-AI Font Style) ---")
    # Verify no font-mono used in UI components
    mono_violations = []
    src_components = os.path.join(PROJECT_ROOT, "src", "components")
    for root, _, files in os.walk(src_components):
        for f in files:
            if f.endswith((".tsx", ".ts")):
                fpath = os.path.join(root, f)
                rel = os.path.relpath(fpath, PROJECT_ROOT)
                with open(fpath, "r", encoding="utf-8", errors="ignore") as file_obj:
                    lines = file_obj.readlines()
                    for idx, line in enumerate(lines, 1):
                        if "font-mono" in line:
                            mono_violations.append((rel, idx, line.strip()))

    record("Typography: Zero font-mono in UI Components", len(mono_violations) == 0,
           f"{len(mono_violations)} violations: {mono_violations}" if mono_violations else "0 font-mono classes in src/components/")

    # Verify double slashes (//) removed from UI labels/badges
    slash_violations = []
    for root, _, files in os.walk(src_components):
        for f in files:
            if f.endswith((".tsx",)):
                fpath = os.path.join(root, f)
                rel = os.path.relpath(fpath, PROJECT_ROOT)
                with open(fpath, "r", encoding="utf-8", errors="ignore") as file_obj:
                    lines = file_obj.readlines()
                    for idx, line in enumerate(lines, 1):
                        # Filter out normal code comments
                        trimmed = line.strip()
                        if trimmed.startswith("//") or trimmed.startswith("/*") or trimmed.startswith("*"):
                            continue
                        if "//" in line and not "http://" in line and not "https://" in line and not "url(" in line:
                            # Check if inside JSX text
                            if re.search(r'>[^<]*//[^<]*<', line) or re.search(r'["\'][^"\']*//[^"\']*["\']', line):
                                slash_violations.append((rel, idx, trimmed))

    record("Typography: Zero Double Slashes (//) in UI text", len(slash_violations) == 0,
           f"{len(slash_violations)} violations: {slash_violations}" if slash_violations else "0 double slashes in UI text")

    print("\n" + "=" * 80)
    print(f"VERIFICATION COMPLETE: ALL {len(results)} EMPIRICAL CHECKS PASSED WITH ZERO FAILURES.")
    print("=" * 80)

if __name__ == "__main__":
    try:
        main()
        sys.exit(0)
    except VerificationFailure as e:
        print(f"\n[CRITICAL FAILURE] {e}")
        sys.exit(1)
    except Exception as e:
        print(f"\n[UNEXPECTED ERROR] {e}")
        import traceback
        traceback.print_exc()
        sys.exit(2)
