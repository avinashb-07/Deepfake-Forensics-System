import librosa
import numpy as np
import uuid
import os
import io
from app.audio_heatmap import generate_audio_heatmap


def analyze_audio(audio_bytes: bytes):
    """
    Production-grade audio deepfake analysis

    RETURNS (GUARANTEED):
    (is_fake: bool, confidence: float, heatmap_filename: str | None, extra_info: dict)
    """

    # =========================
    # HEATMAP DIR
    # =========================
    HEATMAP_DIR = os.path.join(os.getcwd(), "heatmaps")
    os.makedirs(HEATMAP_DIR, exist_ok=True)

    # =========================
    # LOAD AUDIO
    # =========================
    y, sr = librosa.load(io.BytesIO(audio_bytes), sr=None, mono=True)
    duration = librosa.get_duration(y=y, sr=sr)

    # =========================
    # FEATURE EXTRACTION
    # =========================
    mfcc = librosa.feature.mfcc(y=y, sr=sr, n_mfcc=13)
    mfcc_variance = float(np.var(mfcc))

    spectral_flatness = float(
        np.mean(librosa.feature.spectral_flatness(y=y))
    )

    zero_crossing_rate = float(
        np.mean(librosa.feature.zero_crossing_rate(y))
    )

    # =========================
    # FORENSIC HEURISTICS
    # =========================
    forensic_flags = 0

    # 🔥 Strong indicators (voice cloning artifacts)
    if mfcc_variance > 9000:
        forensic_flags += 1

    if spectral_flatness > 0.65:
        forensic_flags += 1

    # 🔥 Weak indicator (only supports others)
    if zero_crossing_rate > 0.08:
        forensic_flags += 0.5

    # =========================
    # VERDICT LOGIC (CRITICAL FIX)
    # =========================
    is_fake = (
        forensic_flags >= 2 and
        duration >= 2.5        # very short clips are unreliable
    )

    # Confidence is NOT flags directly
    if is_fake:
        confidence = min(1.0, 0.55 + (forensic_flags * 0.15))
    else:
        confidence = max(0.1, 0.4 - (forensic_flags * 0.1))

    confidence = round(confidence, 3)

    # =========================
    # HEATMAP GENERATION
    # =========================
    heatmap_filename = f"audio-heatmap-{uuid.uuid4()}.png"
    heatmap_path = os.path.join(HEATMAP_DIR, heatmap_filename)

    generate_audio_heatmap(audio_bytes, heatmap_path)

    if not os.path.exists(heatmap_path):
        heatmap_filename = None

    # =========================
    # FORENSIC META
    # =========================
    extra_info = {
        "duration_sec": round(duration, 2),
        "mfcc_variance": round(mfcc_variance, 2),
        "spectral_flatness": round(spectral_flatness, 3),
        "zero_crossing_rate": round(zero_crossing_rate, 3),
        "forensic_flags": forensic_flags
    }

    return is_fake, confidence, heatmap_filename, extra_info
