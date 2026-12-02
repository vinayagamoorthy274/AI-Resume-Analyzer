package com.example.resume_analyzer_backend;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HelloController {

    @GetMapping("/")
    public String home() {
        return "AI Resume Analyzer Backend is Running Successfully!";
    }
}