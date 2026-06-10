package com.deepfake.forensics.service.ai;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;

@JsonIgnoreProperties(ignoreUnknown = true) // 🔥 THIS FIXES EVERYTHING
public class AIResponse {

    @JsonProperty("is_fake")
    private boolean fake;

    private double confidence;
    private String message;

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

    /**
     * 🔥 Extract heatmap filename from AI message
     * Works for image, video, audio
     *
     * Example:
     * "Heatmap generated: audio-heatmap-xyz.png"
     */
    public String extractHeatmapPath() {
        if (message != null && message.toLowerCase().contains("heatmap")) {
            String[] parts = message.split(":");
            if (parts.length > 1) {
                return parts[1].trim();
            }
        }
        return null;
    }
}
