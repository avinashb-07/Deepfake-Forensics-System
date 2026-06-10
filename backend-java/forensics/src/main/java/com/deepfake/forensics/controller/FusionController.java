package com.deepfake.forensics.controller;

import com.deepfake.forensics.model.FusionResult;
import com.deepfake.forensics.service.FusionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/fusion")
public class FusionController {

    @Autowired
    private FusionService fusionService;

    /**
     * 🔥 Trigger final fusion for an evidence
     */
    @PostMapping("/{evidenceId}")
    public FusionResult fuse(@PathVariable String evidenceId) {
        return fusionService.fuseEvidence(evidenceId);
    }
}
