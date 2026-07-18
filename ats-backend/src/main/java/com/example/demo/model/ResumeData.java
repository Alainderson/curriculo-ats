package com.example.demo.model;

import lombok.Data;
import java.util.List;

@Data
public class ResumeData {
    private String templateType; // e.g. "ATS", "EUROPASS", "MODERN", "EXECUTIVE", "MINIMALIST"
    private PersonalInfo personalInfo;
    private List<Experience> experiences;
    private List<Education> education;
    private List<Project> projects;
    private List<String> skills;
    private List<String> languages;
}
