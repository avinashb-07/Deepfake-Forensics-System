package com.deepfake.forensics.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import java.time.LocalDateTime;

@Entity
public class AnalysisResult {

    @Id
    private String id;

    private String evidenceId;
    private boolean fake;
    private double confidence;
    private String message;

    // 🔥 NEW: store heatmap image file name/path
    private String heatmapPath;

    private LocalDateTime analyzedAt;

    public String getId() {
        return id;
    }
    public void setId(String id) {
        this.id = id;
    }

    public String getEvidenceId() {
        return evidenceId;
    }
    public void setEvidenceId(String evidenceId) {
        this.evidenceId = evidenceId;
    }

    public boolean isFake() {
        return fake;
    }
    public void setFake(boolean fake) {
        this.fake = fake;
    }

    public double getConfidence() {
        return confidence;
    }
    public void setConfidence(double confidence) {
        this.confidence = confidence;
    }

    public String getMessage() {
        return message;
    }
    public void setMessage(String message) {
        this.message = message;
    }

    // 🔥 Heatmap getters/setters
    public String getHeatmapPath() {
        return heatmapPath;
    }
    public void setHeatmapPath(String heatmapPath) {
        this.heatmapPath = heatmapPath;
    }

    public LocalDateTime getAnalyzedAt() {
        return analyzedAt;
    }
    public void setAnalyzedAt(LocalDateTime analyzedAt) {
        this.analyzedAt = analyzedAt;
    }
}
