package com.deepfake.forensics.service;

import com.deepfake.forensics.model.AnalysisResult;
import com.deepfake.forensics.model.FusionResult;
import com.deepfake.forensics.repository.AnalysisResultRepository;
import com.deepfake.forensics.repository.FusionResultRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class FusionService {

    @Autowired
    private AnalysisResultRepository analysisResultRepository;

    @Autowired
    private FusionResultRepository fusionResultRepository;

    /**
     * 🔥 Multi-modal fusion logic
     */
    public FusionResult fuseEvidence(String evidenceId) {

        List<AnalysisResult> results =
                analysisResultRepository.findByEvidenceId(evidenceId);

        if (results.isEmpty()) {
            throw new RuntimeException("No analysis results found for fusion");
        }

        double weightedScore = 0.0;
        double totalWeight = 0.0;

        boolean imageUsed = false;
        boolean videoUsed = false;
        boolean audioUsed = false;

        StringBuilder explanation = new StringBuilder("Fusion analysis:\n");

        for (AnalysisResult r : results) {

            double weight = determineWeight(r);
            weightedScore += r.getConfidence() * weight;
            totalWeight += weight;

            if (r.getMessage().toLowerCase().contains("image")) imageUsed = true;
            if (r.getMessage().toLowerCase().contains("video")) videoUsed = true;
            if (r.getMessage().toLowerCase().contains("audio")) audioUsed = true;

            explanation.append("- ")
                    .append(r.getMessage())
                    .append(" | confidence=")
                    .append(r.getConfidence())
                    .append("\n");
        }

        double finalConfidence =
                totalWeight == 0 ? 0 : weightedScore / totalWeight;

        boolean finalFake = finalConfidence >= 0.6;

        FusionResult fusion = new FusionResult();
        fusion.setId(UUID.randomUUID().toString());
        fusion.setEvidenceId(evidenceId);
        fusion.setFinalFake(finalFake);
        fusion.setFinalConfidence(round(finalConfidence));
        fusion.setExplanation(explanation.toString());
        fusion.setImageUsed(imageUsed);
        fusion.setVideoUsed(videoUsed);
        fusion.setAudioUsed(audioUsed);
        fusion.setFusedAt(LocalDateTime.now());

        return fusionResultRepository.save(fusion);
    }

    // =====================
    // Weight Rules (LOCKED)
    // =====================
    private double determineWeight(AnalysisResult r) {

        String msg = r.getMessage().toLowerCase();

        if (msg.contains("video")) return 0.5;
        if (msg.contains("image")) return 0.3;
        if (msg.contains("audio")) return 0.2;

        return 0.1;
    }

    private double round(double v) {
        return Math.round(v * 1000.0) / 1000.0;
    }
}
