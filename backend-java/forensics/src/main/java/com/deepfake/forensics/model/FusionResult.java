package com.deepfake.forensics.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import java.time.LocalDateTime;

@Entity
public class FusionResult {

    @Id
    private String id;

    private String evidenceId;

    // 🔥 FINAL VERDICT
    private boolean finalFake;
    private double finalConfidence;

    // Explanation for court / dashboard
    private String explanation;

    // Which modalities were used
    private boolean imageUsed;
    private boolean videoUsed;
    private boolean audioUsed;

    private LocalDateTime fusedAt;

    // =====================
    // Getters & Setters
    // =====================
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

    public boolean isFinalFake() {
        return finalFake;
    }
    public void setFinalFake(boolean finalFake) {
        this.finalFake = finalFake;
    }

    public double getFinalConfidence() {
        return finalConfidence;
    }
    public void setFinalConfidence(double finalConfidence) {
        this.finalConfidence = finalConfidence;
    }

    public String getExplanation() {
        return explanation;
    }
    public void setExplanation(String explanation) {
        this.explanation = explanation;
    }

    public boolean isImageUsed() {
        return imageUsed;
    }
    public void setImageUsed(boolean imageUsed) {
        this.imageUsed = imageUsed;
    }

    public boolean isVideoUsed() {
        return videoUsed;
    }
    public void setVideoUsed(boolean videoUsed) {
        this.videoUsed = videoUsed;
    }

    public boolean isAudioUsed() {
        return audioUsed;
    }
    public void setAudioUsed(boolean audioUsed) {
        this.audioUsed = audioUsed;
    }

    public LocalDateTime getFusedAt() {
        return fusedAt;
    }
    public void setFusedAt(LocalDateTime fusedAt) {
        this.fusedAt = fusedAt;
    }
}
