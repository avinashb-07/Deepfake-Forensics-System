package com.deepfake.forensics.service.ai;

import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.*;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;

@Component
public class AIClient {

    // 🔹 AI Engine Endpoints
    private static final String IMAGE_AI_URL = "http://127.0.0.1:8000/analyze";
    private static final String VIDEO_AI_URL = "http://127.0.0.1:8000/analyze/video";
    private static final String AUDIO_AI_URL = "http://127.0.0.1:8000/analyze/audio";

    private final RestTemplate restTemplate = new RestTemplate();

    // =========================
    // IMAGE ANALYSIS
    // =========================
    public String analyzeImage(byte[] fileBytes, String fileName) {
        return sendMultipartRequest(IMAGE_AI_URL, fileBytes, fileName);
    }

    // =========================
    // VIDEO ANALYSIS
    // =========================
    public String analyzeVideo(byte[] fileBytes, String fileName) {
        return sendMultipartRequest(VIDEO_AI_URL, fileBytes, fileName);
    }

    // =========================
    // AUDIO ANALYSIS (NEW 🔥)
    // =========================
    public String analyzeAudio(byte[] fileBytes, String fileName) {
        return sendMultipartRequest(AUDIO_AI_URL, fileBytes, fileName);
    }

    // =========================
    // COMMON MULTIPART SENDER
    // =========================
    private String sendMultipartRequest(String url, byte[] fileBytes, String fileName) {

        ByteArrayResource resource = new ByteArrayResource(fileBytes) {
            @Override
            public String getFilename() {
                return fileName;
            }
        };

        MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
        body.add("file", resource);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.MULTIPART_FORM_DATA);

        HttpEntity<MultiValueMap<String, Object>> request =
                new HttpEntity<>(body, headers);

        ResponseEntity<String> response =
                restTemplate.postForEntity(url, request, String.class);

        return response.getBody();
    }
}
