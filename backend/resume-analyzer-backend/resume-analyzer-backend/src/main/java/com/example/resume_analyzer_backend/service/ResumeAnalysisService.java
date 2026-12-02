package com.example.resume_analyzer_backend.service;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

@Service
public class ResumeAnalysisService {

    public Map<String, Object> analyzeResume(String resumeText) {

        String text = resumeText.toLowerCase();

        List<String> skills = new ArrayList<>();

        String[] commonSkills = {
                "java",
                "python",
                "spring boot",
                "spring",
                "react",
                "javascript",
                "html",
                "css",
                "mysql",
                "mongodb",
                "sql",
                "hibernate",
                "git",
                "docker"
        };

        for (String skill : commonSkills) {
            if (text.contains(skill)) {
                skills.add(skill);
            }
        }

        Map<String, Object> result = new LinkedHashMap<>();

        result.put("detectedSkills", skills);
        result.put("totalSkillsFound", skills.size());

        if (skills.isEmpty()) {
            result.put("message", "No common technical skills detected");
        } else {
            result.put("message", "Resume analyzed successfully");
        }

        return result;
    }
}