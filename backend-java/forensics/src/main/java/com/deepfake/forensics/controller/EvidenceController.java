package com.deepfake.forensics.controller;

import com.deepfake.forensics.model.Evidence;
import com.deepfake.forensics.service.EvidenceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/evidence")
public class EvidenceController {

    @Autowired
    private EvidenceService evidenceService;

    /**
     * 🔥 SINGLE UNIFIED UPLOAD ENDPOINT
     * Supports: image / video / audio
     */
    @PostMapping("/upload")
    public Evidence uploadEvidence(@RequestParam("file") MultipartFile file) throws Exception {

        String contentType = file.getContentType();
        if (contentType == null) {
            throw new RuntimeException("Unsupported file type");
        }

        if (contentType.startsWith("image/")) {
            return evidenceService.processEvidence(file);
        }

        if (contentType.startsWith("video/")) {
            return evidenceService.processEvidence(file);
        }

        if (contentType.startsWith("audio/")) {
            return evidenceService.processAudioEvidence(file);
        }

        throw new RuntimeException("Unsupported file type: " + contentType);
    }

    /**
     * 🔍 Fetch evidence by ID
     */
    @GetMapping("/{id}")
    public Evidence getEvidence(@PathVariable String id) {
        return evidenceService.getEvidenceById(id);
    }
}
