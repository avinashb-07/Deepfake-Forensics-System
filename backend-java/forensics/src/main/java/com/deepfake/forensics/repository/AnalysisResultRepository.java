package com.deepfake.forensics.repository;

import com.deepfake.forensics.model.AnalysisResult;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AnalysisResultRepository extends JpaRepository<AnalysisResult, String> {
    List<AnalysisResult> findByEvidenceId(String evidenceId);
}
