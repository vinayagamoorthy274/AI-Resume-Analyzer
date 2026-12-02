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

import com.example.resume_analyzer_backend.service.PdfTextExtractionService;

@RestController
@RequestMapping("/api/resumes")
@CrossOrigin(origins = "http://localhost:5173")
public class PdfTextExtractionController {

    private final PdfTextExtractionService pdfTextExtractionService;

    public PdfTextExtractionController(
            PdfTextExtractionService pdfTextExtractionService) {
        this.pdfTextExtractionService = pdfTextExtractionService;
    }

    @PostMapping("/extract-text")
    public String extractText(@RequestParam("file") MultipartFile file)
            throws IOException {

        // Project folder-ல் uploads folder
        Path uploadDir = Paths.get("uploads").toAbsolutePath();

        // uploads folder இல்லையென்றால் create செய்யும்
        Files.createDirectories(uploadDir);

        // PDF file path
        Path filePath = uploadDir.resolve(file.getOriginalFilename());

        // File save
        Files.write(filePath, file.getBytes());

        // PDF text extract
        return pdfTextExtractionService.extractText(
                filePath.toString()
        );
    }
}