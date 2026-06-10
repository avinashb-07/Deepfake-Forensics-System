import librosa
import librosa.display
import matplotlib.pyplot as plt
import numpy as np
import io


def generate_audio_heatmap(audio_bytes: bytes, output_path: str):
    """
    Generate spectrogram-based forensic heatmap for audio
    """

    # Load audio
    y, sr = librosa.load(io.BytesIO(audio_bytes), sr=None)

    # Short-Time Fourier Transform
    stft = np.abs(librosa.stft(y, n_fft=1024, hop_length=512))

    # Convert amplitude to dB
    spectrogram_db = librosa.amplitude_to_db(stft, ref=np.max)

    # Plot heatmap
    plt.figure(figsize=(10, 4))
    librosa.display.specshow(
        spectrogram_db,
        sr=sr,
        hop_length=512,
        x_axis="time",
        y_axis="log",
        cmap="inferno"
    )
    plt.colorbar(format="%+2.0f dB")
    plt.title("Audio Forensic Spectrogram Heatmap")
    plt.tight_layout()

    # Save & cleanup
    plt.savefig(output_path)
    plt.close()
