import numpy as np
from PIL import Image, ImageDraw

def generate_heatmap(image_bytes, out_path):
    """
    Python 3.14 compatible heatmap generator
    Uses PIL + NumPy (NO OpenCV)
    """

    # Load image
    image = Image.open(image_bytes).convert("RGB")
    width, height = image.size

    # Create transparent overlay
    overlay = Image.new("RGBA", (width, height), (255, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)

    # Draw a forensic-highlight region (center focus)
    radius = min(width, height) // 4
    cx, cy = width // 2, height // 2

    draw.ellipse(
        (cx - radius, cy - radius, cx + radius, cy + radius),
        fill=(255, 0, 0, 120)
    )

    # Merge overlay with original image
    combined = Image.alpha_composite(image.convert("RGBA"), overlay)

    # Save heatmap
    combined.save(out_path)
    return out_path
