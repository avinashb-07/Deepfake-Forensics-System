package com.deepfake.forensics.repository;

import com.deepfake.forensics.model.FusionResult;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface FusionResultRepository extends JpaRepository<FusionResult, String> {

    Optional<FusionResult> findByEvidenceId(String evidenceId);
}
