package com.deepfake.forensics.controller;

import com.deepfake.forensics.model.AnalysisResult;
import com.deepfake.forensics.repository.AnalysisResultRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/analysis")
public class AnalysisController {

    @Autowired
    private AnalysisResultRepository analysisResultRepository;

    /**
     * 🔍 Fetch AI analysis result(s) for an evidence
     * Used by frontend ResultPage
     */
    @GetMapping("/{evidenceId}")
    public List<AnalysisResult> getAnalysisByEvidenceId(
            @PathVariable String evidenceId
    ) {
        return analysisResultRepository.findByEvidenceId(evidenceId);
    }
}
