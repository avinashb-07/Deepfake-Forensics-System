package com.deepfake.forensics.service;

import com.deepfake.forensics.model.AnalysisResult;
import com.deepfake.forensics.model.Evidence;
import com.deepfake.forensics.repository.AnalysisResultRepository;
import com.deepfake.forensics.repository.EvidenceRepository;
import com.deepfake.forensics.service.ai.AIClient;
import com.deepfake.forensics.service.ai.AIResponse;
import com.deepfake.forensics.utils.HashUtil;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class EvidenceService {

    @Autowired
    private EvidenceRepository evidenceRepository;

    @Autowired
    private AnalysisResultRepository analysisResultRepository;

    @Autowired
    private AIClient aiClient;

    private final ObjectMapper objectMapper = new ObjectMapper();

    // =========================
    // SMART EVIDENCE PROCESSOR
    // (IMAGE / VIDEO AUTO)
    // =========================
    public Evidence processEvidence(MultipartFile file) throws Exception {

        Evidence savedEvidence = saveEvidence(file);

        String contentType = file.getContentType();
        String aiJson;

        if (contentType == null) {
            throw new RuntimeException("File content type not detected");
        }

        // 🔥 STRICT ROUTING (NO MORE MIXUPS)
        if (contentType.startsWith("image")) {
            aiJson = aiClient.analyzeImage(
                    file.getBytes(),
                    file.getOriginalFilename()
            );
        }
        else if (contentType.startsWith("video")) {
            aiJson = aiClient.analyzeVideo(
                    file.getBytes(),
                    file.getOriginalFilename()
            );
        }
        else {
            throw new RuntimeException("Unsupported file type: " + contentType);
        }

        AIResponse aiResponse = objectMapper.readValue(aiJson, AIResponse.class);
        saveAnalysisResult(savedEvidence, aiResponse);

        return savedEvidence;
    }

    // =========================
    // AUDIO EVIDENCE
    // =========================
    public Evidence processAudioEvidence(MultipartFile file) throws Exception {

        Evidence savedEvidence = saveEvidence(file);

        String aiJson = aiClient.analyzeAudio(
                file.getBytes(),
                file.getOriginalFilename()
        );

        AIResponse aiResponse = objectMapper.readValue(aiJson, AIResponse.class);
        saveAnalysisResult(savedEvidence, aiResponse);

        return savedEvidence;
    }

    // =========================
    // COMMON: SAVE EVIDENCE
    // =========================
    private Evidence saveEvidence(MultipartFile file) throws Exception {

        Evidence evidence = new Evidence();
        evidence.setId(UUID.randomUUID().toString());
        evidence.setFileName(file.getOriginalFilename());
        evidence.setFileType(file.getContentType());
        evidence.setHash(HashUtil.generateSHA256(file.getBytes()));
        evidence.setUploadedAt(LocalDateTime.now());

        return evidenceRepository.save(evidence);
    }

    // =========================
    // COMMON: SAVE ANALYSIS
    // =========================
    private void saveAnalysisResult(Evidence evidence, AIResponse aiResponse) {

        AnalysisResult result = new AnalysisResult();
        result.setId(UUID.randomUUID().toString());
        result.setEvidenceId(evidence.getId());
        result.setFake(aiResponse.isFake());
        result.setConfidence(aiResponse.getConfidence());
        result.setMessage(aiResponse.getMessage());

        // 🔥 Image / Video / Audio compatible
        result.setHeatmapPath(aiResponse.extractHeatmapPath());

        result.setAnalyzedAt(LocalDateTime.now());
        analysisResultRepository.save(result);
    }

    // =========================
    // FETCH EVIDENCE
    // =========================
    public Evidence getEvidenceById(String id) {
        return evidenceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Evidence not found"));
    }
}
