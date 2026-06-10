from fastapi import FastAPI, UploadFile, File
from app.schemas import AIResult
from app.image_detector import analyze_image
from app.video_detector import analyze_video
from app.audio_detector import analyze_audio
from app.heatmap import generate_heatmap

import io
import uuid
import os

app = FastAPI(title="Deepfake AI Engine")

# 🔥 Central heatmap directory
HEATMAP_DIR = "heatmaps"
os.makedirs(HEATMAP_DIR, exist_ok=True)

# =================================================
# IMAGE ANALYSIS
# =================================================
@app.post("/analyze", response_model=AIResult)
async def analyze_image_file(file: UploadFile = File(...)):

    raw_bytes = await file.read()

    image_bytes_for_ai = io.BytesIO(raw_bytes)
    image_bytes_for_heatmap = io.BytesIO(raw_bytes)

    is_fake, confidence = analyze_image(image_bytes_for_ai)

    heatmap_filename = f"image-heatmap-{uuid.uuid4()}.png"
    heatmap_path = os.path.join(HEATMAP_DIR, heatmap_filename)

    generate_heatmap(image_bytes_for_heatmap, heatmap_path)

    return AIResult(
        is_fake=is_fake,
        confidence=round(confidence, 3),
        message=f"Heatmap generated: {heatmap_filename}",
        modality="image",
        heatmap=heatmap_filename
    )

# =================================================
# VIDEO ANALYSIS
# =================================================
@app.post("/analyze/video", response_model=AIResult)
async def analyze_video_file(file: UploadFile = File(...)):

    video_bytes = await file.read()

    is_fake, confidence, heatmap_filename = analyze_video(video_bytes)

    message = (
        f"Heatmap generated: {heatmap_filename}"
        if heatmap_filename
        else "Video deepfake analysis completed"
    )

    return AIResult(
        is_fake=is_fake,
        confidence=round(confidence, 3),
        message=message,
        modality="video",
        heatmap=heatmap_filename
    )

# =================================================
# AUDIO ANALYSIS
# =================================================
@app.post("/analyze/audio", response_model=AIResult)
async def analyze_audio_file(file: UploadFile = File(...)):

    audio_bytes = await file.read()

    is_fake, confidence, heatmap_filename, extra_info = analyze_audio(audio_bytes)

    message = (
        f"Heatmap generated: {heatmap_filename}"
        if heatmap_filename
        else "Audio deepfake analysis completed"
    )

    return AIResult(
        is_fake=is_fake,
        confidence=round(confidence, 3),
        message=message,
        modality="audio",
        heatmap=heatmap_filename,
        extra_info=extra_info
    )
