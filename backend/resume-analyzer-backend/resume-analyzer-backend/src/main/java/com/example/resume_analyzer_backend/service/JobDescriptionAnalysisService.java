package com.example.resume_analyzer_backend.service;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

@Service
public class JobDescriptionAnalysisService {

    public Map<String, Object> analyzeJobDescription(
            String resumeText,
            String jobDescription) {

        String resume = resumeText.toLowerCase();
        String job = jobDescription.toLowerCase();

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

        List<String> matchedSkills = new ArrayList<>();
        List<String> missingSkills = new ArrayList<>();

        for (String skill : commonSkills) {

            if (job.contains(skill)) {

                if (resume.contains(skill)) {
                    matchedSkills.add(skill);
                } else {
                    missingSkills.add(skill);
                }
            }
        }

        int requiredSkills =
                matchedSkills.size() + missingSkills.size();

        double matchPercentage = 0;

        if (requiredSkills > 0) {
            matchPercentage =
                    ((double) matchedSkills.size()
                            / requiredSkills) * 100;
        }

        matchPercentage =
                Math.round(matchPercentage * 100.0) / 100.0;

        // Recommendation
        String recommendation;

        if (matchPercentage >= 80) {
            recommendation =
                    "Excellent match! Your resume is highly suitable for this job.";
        } else if (matchPercentage >= 60) {
            recommendation =
                    "Good match! Improve your missing skills to increase your chances.";
        } else if (matchPercentage >= 40) {
            recommendation =
                    "Average match. Consider learning the missing skills mentioned in the job description.";
        } else {
            recommendation =
                    "Low match. Try improving your technical skills and updating your resume.";
        }

        Map<String, Object> result = new LinkedHashMap<>();

        result.put("matchPercentage", matchPercentage);
        result.put("matchedSkills", matchedSkills);
        result.put("missingSkills", missingSkills);
        result.put("requiredSkills", requiredSkills);
        result.put("recommendation", recommendation);

        return result;
    }
}