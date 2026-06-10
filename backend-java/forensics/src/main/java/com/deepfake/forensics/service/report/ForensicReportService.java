package com.deepfake.forensics.service.report;

import com.deepfake.forensics.model.AnalysisResult;
import com.deepfake.forensics.model.Evidence;
import com.lowagie.text.*;
import com.lowagie.text.pdf.PdfWriter;
import org.springframework.stereotype.Service;

import java.io.File;
import java.io.FileOutputStream;

@Service
public class ForensicReportService {

    public String generateReport(Evidence evidence, AnalysisResult result) throws Exception {

        String fileName = "forensic-report-" + evidence.getId() + ".pdf";
        Document document = new Document();
        PdfWriter.getInstance(document, new FileOutputStream(fileName));

        document.open();

        // ===== TITLE =====
        Font titleFont = new Font(Font.HELVETICA, 18, Font.BOLD);
        document.add(new Paragraph("Digital Forensic Analysis Report", titleFont));
        document.add(new Paragraph(" "));

        // ===== EVIDENCE DETAILS =====
        document.add(new Paragraph("Evidence Details", FontFactory.getFont(FontFactory.HELVETICA_BOLD)));
        document.add(new Paragraph("Evidence ID: " + evidence.getId()));
        document.add(new Paragraph("File Name: " + evidence.getFileName()));
        document.add(new Paragraph("SHA-256 Hash: " + evidence.getHash()));
        document.add(new Paragraph("Uploaded At: " + evidence.getUploadedAt()));
        document.add(new Paragraph(" "));

        // ===== AI ANALYSIS =====
        document.add(new Paragraph("AI Analysis Result", FontFactory.getFont(FontFactory.HELVETICA_BOLD)));
        document.add(new Paragraph("Verdict: " + (result.isFake() ? "FAKE" : "REAL")));
        document.add(new Paragraph("Confidence Score: " + result.getConfidence()));
        document.add(new Paragraph("Analysis Time: " + result.getAnalyzedAt()));
        document.add(new Paragraph("Conclusion: " + result.getMessage()));
        document.add(new Paragraph(" "));

        // ===== HEATMAP SECTION =====
        if (result.getHeatmapPath() != null) {

            File heatmapFile = resolveHeatmapFile(result.getHeatmapPath());

            if (heatmapFile.exists()) {

                document.add(new Paragraph(
                        "Visual Forensic Evidence (Heatmap)",
                        FontFactory.getFont(FontFactory.HELVETICA_BOLD)
                ));
                document.add(new Paragraph(" "));

                Image heatmapImage = Image.getInstance(heatmapFile.getAbsolutePath());
                heatmapImage.scaleToFit(400, 400);
                heatmapImage.setAlignment(Image.ALIGN_CENTER);

                document.add(heatmapImage);
                document.add(new Paragraph(" "));
            } else {
                document.add(new Paragraph(
                        "Heatmap image not found at resolved path: " + heatmapFile.getAbsolutePath()
                ));
            }
        } else {
            document.add(new Paragraph("No heatmap generated for this analysis."));
        }

        // ===== FOOTER =====
        document.add(new Paragraph(" "));
        document.add(new Paragraph(
                "© 2026 Avinash Bhondave · Deepfake Detector · All Rights Reserved",
                FontFactory.getFont(FontFactory.HELVETICA_OBLIQUE)
        ));

        document.close();

        return fileName;
    }

    /**
     * 🔥 Dynamically resolve heatmap file from project root
     */
    private File resolveHeatmapFile(String heatmapFileName) {

        // backend-java/forensics (current working dir)
        File currentDir = new File(System.getProperty("user.dir"));

        // Move up to Deepfake-Forensics-System
        File projectRoot = currentDir.getParentFile().getParentFile();

        // ai-engine/heatmaps/{filename}
        return new File(projectRoot, "ai-engine/heatmaps/" + heatmapFileName);
    }
}
