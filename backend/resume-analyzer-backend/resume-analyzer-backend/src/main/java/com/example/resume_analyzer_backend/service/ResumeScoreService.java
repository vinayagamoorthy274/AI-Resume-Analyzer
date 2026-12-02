package com.example.resume_analyzer_backend.service;

import java.util.LinkedHashMap;
import java.util.Map;

import org.springframework.stereotype.Service;

@Service
public class ResumeScoreService {

    public Map<String, Object> calculateScore(String resumeText) {

        String text = resumeText.toLowerCase();

        int score = 0;

        // Skills
        if (text.contains("java") ||
            text.contains("python") ||
            text.contains("react") ||
            text.contains("spring boot")) {
            score += 20;
        }

        // Education
        if (text.contains("education") ||
            text.contains("degree") ||
            text.contains("b.e") ||
            text.contains("b.tech")) {
            score += 20;
        }

        // Projects
        if (text.contains("project") ||
            text.contains("projects")) {
            score += 20;
        }

        // Experience
        if (text.contains("experience") ||
            text.contains("internship")) {
            score += 20;
        }

        // Contact information
        if (text.contains("@") &&
            text.matches("(?s).*\\d{10}.*")) {
            score += 20;
        }

        String level;

        if (score >= 80) {
            level = "Excellent Resume";
        } else if (score >= 60) {
            level = "Good Resume";
        } else if (score >= 40) {
            level = "Average Resume";
        } else {
            level = "Needs Improvement";
        }

        Map<String, Object> result = new LinkedHashMap<>();

        result.put("resumeScore", score);
        result.put("level", level);

        return result;
    }
}