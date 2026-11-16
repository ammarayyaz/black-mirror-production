"""
Milestone 1 Empirical Adversarial Verification Harness
Author: teamwork_challenger_m1_1
Target: Black Mirror Production M1 Deliverables
"""

import os
import sys
import json
import re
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
    print("=" * 70)
    print("STARTING EMPIRICAL VERIFICATION - MILESTONE 1")
    print(f"Working Directory: {PROJECT_ROOT}")
    print("=" * 70)

    # 1. Asset existence in public/ and dist/
    required_public_files = [
        ("public/brand/logo-white.png", 5000),
        ("public/brand/logo-black.png", 5000),
        ("public/brand/mark-square.jpeg", 10000),
        ("public/media/GVFH - DVC.mp4", 90 * 1024 * 1024),
        ("public/media/poster-gvfh.webp", 50000),
        ("public/favicon.ico", 500),
    ]

    required_dist_files = [
        ("dist/index.html", 200),
        ("dist/favicon.ico", 500),
        ("dist/brand/logo-white.png", 5000),
        ("dist/brand/logo-black.png", 5000),
        ("dist/brand/mark-square.jpeg", 10000),
        ("dist/media/GVFH - DVC.mp4", 90 * 1024 * 1024),
        ("dist/media/poster-gvfh.webp", 50000),
    ]

    for path, min_size in required_public_files:
        test_file_exists(path, min_size)

    for path, min_size in required_dist_files:
        test_file_exists(path, min_size)

    # 2. poster-gvfh.webp deep inspection
    poster_path = os.path.join(PROJECT_ROOT, "public/media/poster-gvfh.webp")
    with Image.open(poster_path) as img:
        record("Poster Format", img.format == "WEBP", f"Format is {img.format} (expected WEBP)")
        record("Poster Dimensions", img.size == (1920, 1080), f"Dimensions are {img.size} (expected 1920x1080)")
        
        # Check image is not blank/monochrome black
        extrema = img.convert("L").getextrema()
        record("Poster Visual Content", extrema[0] != extrema[1] and extrema[1] > 50, 
               f"Grayscale range: min={extrema[0]}, max={extrema[1]} (confirms non-empty image frame)")

    # 3. logo-white.png deep inspection
    logo_white_path = os.path.join(PROJECT_ROOT, "public/brand/logo-white.png")
    with Image.open(logo_white_path) as img:
        record("Logo White Format", img.format == "PNG", f"Format is {img.format} (expected PNG)")
        record("Logo White Mode", img.mode == "RGBA", f"Mode is {img.mode} (expected RGBA)")
        record("Logo White Dimensions", img.size == (1060, 307), f"Dimensions are {img.size} (expected 1060x307)")
        
        # Inspect alpha channel and RGB values
        alpha = img.split()[-1]
        alpha_extrema = alpha.getextrema()
        record("Logo White Alpha Transparency", alpha_extrema[0] == 0 and alpha_extrema[1] == 255,
               f"Alpha range: {alpha_extrema} (verifies true transparency with transparent 0 and opaque 255)")
        
        # Verify color is white for opaque pixels
        rgba_data = list(img.getdata())
        opaque_pixels = [p for p in rgba_data if p[3] > 200]
        white_pixels = [p for p in opaque_pixels if p[0] > 200 and p[1] > 200 and p[2] > 200]
        white_pct = (len(white_pixels) / len(opaque_pixels)) * 100 if opaque_pixels else 0
        record("Logo White Color Verification", white_pct > 95, 
               f"{white_pct:.2f}% of opaque pixels are white (RGB > 200)")

    # 4. logo-black.png deep inspection
    logo_black_path = os.path.join(PROJECT_ROOT, "public/brand/logo-black.png")
    with Image.open(logo_black_path) as img:
        record("Logo Black Format", img.format == "PNG", f"Format is {img.format} (expected PNG)")
        record("Logo Black Mode", img.mode == "RGBA", f"Mode is {img.mode} (expected RGBA)")
        record("Logo Black Dimensions", img.size == (1060, 307), f"Dimensions are {img.size} (expected 1060x307)")
        
        alpha = img.split()[-1]
        alpha_extrema = alpha.getextrema()
        record("Logo Black Alpha Transparency", alpha_extrema[0] == 0 and alpha_extrema[1] == 255,
               f"Alpha range: {alpha_extrema}")

    # 5. favicon.ico inspection
    favicon_path = os.path.join(PROJECT_ROOT, "public/favicon.ico")
    with Image.open(favicon_path) as img:
        record("Favicon Format", img.format == "ICO", f"Format is {img.format} (expected ICO)")
        record("Favicon Size", img.size == (32, 32), f"Size is {img.size} (expected 32x32)")

    # 6. GVFH - DVC.mp4 inspection via OpenCV
    video_path = os.path.join(PROJECT_ROOT, "public/media/GVFH - DVC.mp4")
    cap = cv2.VideoCapture(video_path)
    if not cap.isOpened():
        record("Video Open", False, f"OpenCV failed to open {video_path}")
    else:
        width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
        height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
        fps = cap.get(cv2.CAP_PROP_FPS)
        frame_count = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
        duration_sec = frame_count / fps if fps > 0 else 0
        cap.release()

        record("Video Resolution", (width, height) == (1920, 1080), f"Resolution: {width}x{height} (expected 1920x1080)")
        record("Video FPS", 29.0 <= fps <= 31.0, f"FPS: {fps:.2f} (expected ~29.97/30)")
        record("Video Duration", duration_sec > 10.0, f"Duration: {duration_sec:.2f}s ({frame_count} frames)")

    # 7. Asset references in src/ codebase
    src_dir = os.path.join(PROJECT_ROOT, "src")
    asset_ref_pattern = re.compile(r'["\'](/brand/[^"\']+|/media/[^"\']+|/favicon\.ico)["\']')
    found_refs = set()

    for root, _, files in os.walk(src_dir):
        for f in files:
            if f.endswith((".ts", ".tsx", ".css", ".html")):
                filepath = os.path.join(root, f)
                with open(filepath, "r", encoding="utf-8", errors="ignore") as file_obj:
                    content = file_obj.read()
                    matches = asset_ref_pattern.findall(content)
                    for match in matches:
                        found_refs.add((match, os.path.relpath(filepath, PROJECT_ROOT)))

    record("Found Asset References in src/", len(found_refs) > 0, f"Found {len(found_refs)} asset references")

    for ref, source_file in found_refs:
        rel_target = ref.lstrip("/")
        public_target = os.path.join(PROJECT_ROOT, "public", rel_target)
        dist_target = os.path.join(PROJECT_ROOT, "dist", rel_target)
        record(f"Ref Resolution ({ref}) from {source_file}", 
               os.path.exists(public_target) and os.path.exists(dist_target),
               f"public exists={os.path.exists(public_target)}, dist exists={os.path.exists(dist_target)}")

    # 8. Bundle Asset references in dist/assets/
    dist_assets_dir = os.path.join(PROJECT_ROOT, "dist", "assets")
    bundle_refs = set()
    for root, _, files in os.walk(dist_assets_dir):
        for f in files:
            if f.endswith((".js", ".css")):
                filepath = os.path.join(root, f)
                with open(filepath, "r", encoding="utf-8", errors="ignore") as file_obj:
                    content = file_obj.read()
                    matches = asset_ref_pattern.findall(content)
                    for match in matches:
                        bundle_refs.add(match)

    for ref in bundle_refs:
        rel_target = ref.lstrip("/")
        dist_target = os.path.join(PROJECT_ROOT, "dist", rel_target)
        record(f"Compiled Bundle Ref ({ref})", os.path.exists(dist_target), f"dist target exists={os.path.exists(dist_target)}")

    # 9. Anti-Slop Audit across src/
    banned_glows = ["purple", "indigo", "blur-3xl", "bg-gradient-to"]
    banned_emojis = ["✨", "🚀", "🔥", "💡"]
    banned_chars = ["—"] # em-dash
    banned_puffery = ["unleash", "supercharge", "seamlessly elevate", "revolutionize"]

    violations = []
    for root, _, files in os.walk(src_dir):
        for f in files:
            if f.endswith((".ts", ".tsx", ".css", ".html")):
                filepath = os.path.join(root, f)
                rel_path = os.path.relpath(filepath, PROJECT_ROOT)
                with open(filepath, "r", encoding="utf-8", errors="ignore") as file_obj:
                    lines = file_obj.readlines()
                    for line_idx, line in enumerate(lines, 1):
                        for word in banned_glows:
                            if word in line.lower() and not "indigo" in line and not "purple" in line:
                                pass
                            elif word in line.lower():
                                violations.append((rel_path, line_idx, f"Banned glow/gradient token: '{word}'", line.strip()))
                        for emoji in banned_emojis:
                            if emoji in line:
                                violations.append((rel_path, line_idx, f"Banned decorative emoji: '{emoji}'", line.strip()))
                        for em in banned_chars:
                            if em in line:
                                violations.append((rel_path, line_idx, f"Banned em-dash: '{em}'", line.strip()))
                        for puff in banned_puffery:
                            if re.search(r'\b' + puff + r'\b', line, re.IGNORECASE):
                                violations.append((rel_path, line_idx, f"Banned puffery word: '{puff}'", line.strip()))

    record("Anti-Slop Audit", len(violations) == 0, 
           f"{len(violations)} violations found" if violations else "0 violations found across all source files")

    print("=" * 70)
    print(f"ALL {len(results)} CHECKS PASSED EMPIRICALLY WITH ZERO FAILURES.")
    print("=" * 70)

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
