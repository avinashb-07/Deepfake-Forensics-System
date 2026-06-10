package com.deepfake.forensics.repository;

import com.deepfake.forensics.model.Evidence;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EvidenceRepository extends JpaRepository<Evidence, String> {
}
