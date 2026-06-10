import cv2
import tempfile
import os
import numpy as np
from PIL import Image
import io
import uuid

from app.image_detector import analyze_image
from app.heatmap import generate_heatmap

# =========================
# HEATMAP DIRECTORY
# =========================
HEATMAP_DIR = os.path.join(os.getcwd(), "heatmaps")
os.makedirs(HEATMAP_DIR, exist_ok=True)


def analyze_video(video_bytes):
    """
    Production-grade video deepfake analysis

    RETURNS (GUARANTEED):
    (is_fake: bool, confidence: float, heatmap_filename: str | None)
    """

    # =========================
    # SAVE TEMP VIDEO
    # =========================
    with tempfile.NamedTemporaryFile(delete=False, suffix=".mp4") as temp:
        temp.write(video_bytes)
        video_path = temp.name

    cap = cv2.VideoCapture(video_path)

    if not cap.isOpened():
        cap.release()
        os.remove(video_path)
        return False, 0.0, None

    frame_index = 0
    analyzed_frames = []   # [(confidence, frame_rgb)]

    # =========================
    # FRAME SAMPLING
    # =========================
    while True:
        ret, frame = cap.read()
        if not ret:
            break

        frame_index += 1

        # 🔥 Sample every 5th frame
        if frame_index % 5 != 0:
            continue

        try:
            frame_rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            pil_img = Image.fromarray(frame_rgb)

            buf = io.BytesIO()
            pil_img.save(buf, format="JPEG")
            buf.seek(0)

            is_fake_frame, confidence = analyze_image(buf)

            analyzed_frames.append((confidence, frame_rgb))

        except Exception:
            continue

    cap.release()
    os.remove(video_path)

    # =========================
    # NO FRAMES → SAFE EXIT
    # =========================
    if len(analyzed_frames) == 0:
        return False, 0.0, None

    # =========================
    # FORENSIC AGGREGATION
    # =========================
    confidences = [c for c, _ in analyzed_frames]

    avg_confidence = float(np.mean(confidences))
    max_confidence = float(np.max(confidences))

    # 🔥 Correct forensic logic
    # One suspicious frame ≠ fake video
    is_fake_video = (
        max_confidence > 0.70 and
        avg_confidence > 0.45
    )

    final_confidence = round(max_confidence if is_fake_video else avg_confidence, 3)

    # =========================
    # HEATMAP FROM MOST SUSPICIOUS FRAME
    # =========================
    _, key_frame_rgb = max(analyzed_frames, key=lambda x: x[0])

    heatmap_filename = f"video-heatmap-{uuid.uuid4()}.png"
    heatmap_path = os.path.join(HEATMAP_DIR, heatmap_filename)

    key_img = Image.fromarray(key_frame_rgb)
    key_buf = io.BytesIO()
    key_img.save(key_buf, format="JPEG")
    key_buf.seek(0)

    generate_heatmap(key_buf, heatmap_path)

    if not os.path.exists(heatmap_path):
        return is_fake_video, final_confidence, None

    return is_fake_video, final_confidence, heatmap_filename
