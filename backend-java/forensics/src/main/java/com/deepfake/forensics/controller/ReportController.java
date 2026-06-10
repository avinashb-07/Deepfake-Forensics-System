package com.deepfake.forensics.controller;

import com.deepfake.forensics.model.AnalysisResult;
import com.deepfake.forensics.model.Evidence;
import com.deepfake.forensics.repository.AnalysisResultRepository;
import com.deepfake.forensics.repository.EvidenceRepository;
import com.deepfake.forensics.service.report.ForensicReportService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

@RestController
@RequestMapping("/report")
public class ReportController {

    @Autowired
    private EvidenceRepository evidenceRepository;

    @Autowired
    private AnalysisResultRepository analysisResultRepository;

    @Autowired
    private ForensicReportService reportService;

    /**
     * 📄 Generate & DOWNLOAD forensic PDF report
     */
    @GetMapping("/{evidenceId}")
    public ResponseEntity<byte[]> generateReport(@PathVariable String evidenceId) throws Exception {

        // 1️⃣ Fetch Evidence
        Evidence evidence = evidenceRepository.findById(evidenceId)
                .orElseThrow(() -> new RuntimeException("Evidence not found"));

        // 2️⃣ Fetch AI Analysis Result
        List<AnalysisResult> results = analysisResultRepository.findByEvidenceId(evidenceId);
        if (results.isEmpty()) {
            throw new RuntimeException("No AI analysis found for this evidence");
        }

        AnalysisResult result = results.get(0);

        // 3️⃣ Generate forensic report (returns PDF file path)
        String pdfPath = reportService.generateReport(evidence, result);

        // 4️⃣ Load PDF bytes
        Path path = Path.of(pdfPath);
        byte[] pdfBytes = Files.readAllBytes(path);

        // 5️⃣ Return as downloadable PDF
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=\"Forensic_Report_" + evidenceId + ".pdf\"")
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdfBytes);
    }
}
