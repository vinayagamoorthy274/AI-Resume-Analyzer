package com.example.resume_analyzer_backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.resume_analyzer_backend.entity.Resume;
import com.example.resume_analyzer_backend.repository.ResumeRepository;

@Service
public class ResumeService {

    private final ResumeRepository resumeRepository;

    public ResumeService(ResumeRepository resumeRepository) {
        this.resumeRepository = resumeRepository;
    }

    // Create Resume
    public Resume saveResume(Resume resume) {
        return resumeRepository.save(resume);
    }

    // Get All Resumes
    public List<Resume> getAllResumes() {
        return resumeRepository.findAll();
    }

    // Update Resume
    public Resume updateResume(Long id, Resume resume) {

        Resume existingResume = resumeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Resume not found"));

        existingResume.setName(resume.getName());
        existingResume.setEmail(resume.getEmail());
        existingResume.setPhone(resume.getPhone());
        existingResume.setSkills(resume.getSkills());
        existingResume.setEducation(resume.getEducation());
        existingResume.setExperience(resume.getExperience());

        return resumeRepository.save(existingResume);
    }

    // Delete Resume
    public void deleteResume(Long id) {
        resumeRepository.deleteById(id);
    }
}