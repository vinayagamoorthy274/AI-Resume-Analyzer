package com.example.resume_analyzer_backend.controller;

import java.util.Map;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.resume_analyzer_backend.service.ResumeScoreService;

@RestController
@RequestMapping("/api/resumes")
@CrossOrigin(origins = "http://localhost:5173")
public class ResumeScoreController {

    private final ResumeScoreService resumeScoreService;

    public ResumeScoreController(ResumeScoreService resumeScoreService) {
        this.resumeScoreService = resumeScoreService;
    }

    @PostMapping("/score")
    public Map<String, Object> calculateResumeScore(
            @RequestBody Map<String, String> request) {

        String resumeText = request.get("resumeText");

        return resumeScoreService.calculateScore(resumeText);
    }
}