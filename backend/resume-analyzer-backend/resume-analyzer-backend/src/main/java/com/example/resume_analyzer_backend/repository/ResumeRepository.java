package com.example.resume_analyzer_backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.resume_analyzer_backend.entity.Resume;

public interface ResumeRepository extends JpaRepository<Resume, Long> {
}