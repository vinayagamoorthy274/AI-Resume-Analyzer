package com.example.resume_analyzer_backend.controller;

import java.util.Map;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.resume_analyzer_backend.service.JobDescriptionAnalysisService;

@RestController
@RequestMapping("/api/resumes")
@CrossOrigin(origins = "http://localhost:5173")
public class JobDescriptionAnalysisController {

    private final JobDescriptionAnalysisService analysisService;

    public JobDescriptionAnalysisController(
            JobDescriptionAnalysisService analysisService) {
        this.analysisService = analysisService;
    }

    @PostMapping("/match")
    public Map<String, Object> matchResumeWithJob(
            @RequestBody Map<String, String> request) {

        String resumeText = request.get("resumeText");
        String jobDescription = request.get("jobDescription");

        return analysisService.analyzeJobDescription(
                resumeText,
                jobDescription
        );
    }
}