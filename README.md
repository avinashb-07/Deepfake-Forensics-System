<div align="center">

# 🔍 Deepfake Forensics System

### AI-Powered Deepfake Detection with Forensic-Grade PDF Reporting

[![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.100%2B-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot-4.0-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![PyTorch](https://img.shields.io/badge/PyTorch-2.x-EE4C2C?style=for-the-badge&logo=pytorch&logoColor=white)](https://pytorch.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](./LICENSE)

**Developed by Avinash Bhondave**

A full-stack deepfake forensics platform that detects manipulated **images**, **videos**, and **audio** using deep learning, generates visual heatmaps of suspicious regions, and produces court-ready forensic PDF reports with evidence chain-of-custody tracking.

</div>

---

## 📸 System Outputs

### Image Forensic Heatmap
Suspicious regions in an image are highlighted in red — the model isolates facial anomalies introduced by GAN-based deepfake generation.

![Image Heatmap Demo](assets/screenshots/image-heatmap-demo.png)

### Audio Forensic Spectrogram Heatmap
Voice cloning artifacts are visualized as a frequency-domain spectrogram, revealing unnatural patterns in MFCC variance and spectral flatness.

![Audio Heatmap Demo](assets/screenshots/audio-heatmap-demo.png)

---

## ✨ Features

- 🖼️ **Image Deepfake Detection** — ResNet18 + MTCNN face detection pipeline with heuristic forensic scoring
- 🎬 **Video Deepfake Detection** — Frame-level analysis using OpenCV with aggregated confidence scoring and visual heatmap output
- 🎙️ **Audio Deepfake Detection** — MFCC variance, spectral flatness, and zero-crossing rate analysis to detect voice cloning artifacts
- 🌡️ **Forensic Heatmaps** — Visual overlays showing exactly *where* the AI detected manipulation, saved as PNG files
- 📄 **Forensic-Grade PDF Reports** — Auto-generated chain-of-custody PDF reports suitable for legal/investigative use
- 🔍 **Evidence Search** — Look up any past analysis by its unique Evidence ID
- 🗃️ **Evidence Storage** — All results are persisted in a backend database with SHA-256 file hashing
- ⚡ **Multi-modal Fusion** — Combine image + video + audio analysis results into a single unified verdict

---

## 🏗️ System Architecture

The system is split into three independent services that communicate over HTTP:

```
┌─────────────────────────────────────────────────────────────┐
│                        FRONTEND                              │
│              React 19 + Vite + Tailwind CSS                  │
│         Upload Evidence | View Results | Search | Fusion     │
└──────────────────────┬──────────────────────────────────────┘
                       │ REST API calls
┌──────────────────────▼──────────────────────────────────────┐
│                    BACKEND (Java)                            │
│              Spring Boot 4 + H2 Database                     │
│    Evidence Storage | PDF Report Generation | Fusion Logic   │
└──────────────────────┬──────────────────────────────────────┘
                       │ Internal API calls
┌──────────────────────▼──────────────────────────────────────┐
│                   AI ENGINE (Python)                         │
│              FastAPI + PyTorch + librosa                     │
│     Image / Video / Audio Analysis + Heatmap Generation      │
└─────────────────────────────────────────────────────────────┘
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, Vite 7, Tailwind CSS 4, React Router 7 |
| **Backend** | Java 25, Spring Boot 4, H2 Database, Lombok, iText PDF |
| **AI Engine** | Python 3.10+, FastAPI, PyTorch, ResNet18, MTCNN (facenet-pytorch) |
| **Audio Analysis** | librosa, scipy, NumPy |
| **Video Analysis** | OpenCV (cv2), PIL |
| **Heatmaps** | Matplotlib, NumPy |

---

## 📁 Project Structure

```
Deepfake-Forensics-System/
├── ai-engine/                          # Python FastAPI AI service
│   ├── app/
│   │   ├── main.py                     # FastAPI app + API endpoints
│   │   ├── image_detector.py           # ResNet18 + MTCNN image analysis
│   │   ├── video_detector.py           # Frame-by-frame video analysis
│   │   ├── audio_detector.py           # MFCC/spectral audio analysis
│   │   ├── heatmap.py                  # Image heatmap generation
│   │   ├── audio_heatmap.py            # Audio spectrogram heatmap
│   │   ├── schemas.py                  # Pydantic response models
│   │   └── utils.py                    # Shared utilities
│   ├── heatmaps/                       # Generated heatmap output PNGs
│   └── requirements.txt
│
├── backend-java/forensics/             # Spring Boot backend
│   └── src/main/java/com/deepfake/forensics/
│       ├── controller/                 # REST controllers (Analysis, Evidence, Report, Fusion)
│       ├── service/
│       │   ├── ai/                     # AIClient.java — calls Python AI engine
│       │   └── report/ForensicReportService.java  # PDF report generator
│       ├── model/                      # JPA entities (AnalysisResult, Evidence, FusionResult)
│       ├── repository/                 # Spring Data repositories
│       └── config/CorsConfig.java      # CORS configuration
│
├── frontend/                           # React frontend
│   └── src/
│       ├── pages/                      # HomePage, UploadPage, ResultPage, SearchPage, FusionPage
│       ├── components/                 # Navbar, Footer, ConfidenceMeter, VerdictBadge, etc.
│       ├── api/api.js                  # Axios API client
│       └── utils/format.js             # Formatting helpers
│
├── assets/screenshots/                 # README screenshots & demo outputs
├── DeepFake Forensics Tool Running Commands.docx   # Setup & run guide
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Python** 3.10 or higher
- **Java** 25 (JDK)
- **Node.js** 18+ and npm
- **Git**

---

### Step 1 — Clone the Repository

```bash
git clone https://github.com/avinashb-07/Deepfake-Forensics-System.git
cd Deepfake-Forensics-System
```

---

### Step 2 — Start the AI Engine (Python / FastAPI)

```bash
cd ai-engine

# Create and activate a virtual environment
python -m venv venv
source venv/bin/activate        # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start the AI engine server
uvicorn app.main:app --reload --port 8000
```

The AI engine will be running at **http://localhost:8000**

---

### Step 3 — Start the Backend (Java / Spring Boot)

```bash
cd backend-java/forensics

# Run with Gradle wrapper
./gradlew bootRun          # On Windows: gradlew.bat bootRun
```

The backend will be running at **http://localhost:8080**

---

### Step 4 — Start the Frontend (React / Vite)

```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will be running at **http://localhost:5173**

---

## 🔬 How It Works

### Image Analysis
1. **Face Detection** — MTCNN detects and crops the face region from the uploaded image
2. **Feature Extraction** — ResNet18 (pretrained on ImageNet) extracts a 512-dimensional feature vector
3. **Forensic Scoring** — The L2 norm of the feature vector is used as an anomaly score; deepfakes tend to produce abnormal feature magnitudes
4. **Heatmap** — A red circular overlay is drawn over the detected face region to indicate the area of interest
5. **Verdict** — Anomaly score > 0.65 → FAKE; otherwise REAL, with calibrated confidence

### Video Analysis
1. Frames are sampled from the uploaded video using OpenCV
2. Each sampled frame is passed through the image analysis pipeline
3. Per-frame confidence scores are aggregated to produce a final verdict
4. A representative heatmap frame is saved as the visual output

### Audio Analysis
1. **Feature Extraction** — MFCC (Mel-frequency cepstral coefficients), spectral flatness, and zero-crossing rate are computed using librosa
2. **Forensic Flags** — MFCC variance > 9000, spectral flatness > 0.65, and high ZCR are flagged as voice cloning artifacts
3. **Verdict** — 2+ forensic flags on a clip ≥ 2.5 seconds → FAKE
4. **Spectrogram Heatmap** — A frequency-domain spectrogram is generated showing energy distribution across time

### Forensic PDF Report
- Generated by the Java backend using iText
- Includes: evidence ID, file hash (SHA-256), analysis timestamp, confidence score, verdict, heatmap reference, and copyright/chain-of-custody footer
- Suitable for use as digital forensic evidence documentation

---

## 📡 API Reference

### AI Engine (Port 8000)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/analyze` | Analyze an image for deepfake |
| `POST` | `/analyze/video` | Analyze a video for deepfake |
| `POST` | `/analyze/audio` | Analyze audio for voice cloning |

### Java Backend (Port 8080)

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/analysis/upload` | Upload and analyze evidence |
| `GET` | `/api/evidence/{id}` | Retrieve evidence by ID |
| `GET` | `/api/report/{id}` | Download forensic PDF report |
| `POST` | `/api/fusion` | Run multi-modal fusion analysis |
| `GET` | `/api/fusion/{id}` | Retrieve fusion result |

---

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you'd like to change.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**© 2026 Avinash Bhondave · Deepfake Forensics System · All Rights Reserved**

*Built with ❤️ for digital forensics and cybersecurity research*

</div>
