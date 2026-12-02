package com.example.resume_analyzer_backend.controller;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/resumes")
@CrossOrigin(origins = "http://localhost:5173")
public class ResumeUploadController {

    @PostMapping("/upload")
    public String uploadResume(@RequestParam("file") MultipartFile file) {

        try {
            String uploadDir = "uploads/";

            Files.createDirectories(Paths.get(uploadDir));

            Path filePath = Paths.get(uploadDir + file.getOriginalFilename());

            Files.write(filePath, file.getBytes());

            return "Resume uploaded successfully: " + file.getOriginalFilename();

        } catch (IOException e) {
            return "Resume upload failed";
        }
    }
}