package com.example.demo.model;

import lombok.Data;
import java.util.List;

@Data
public class ResumeData {
    private String templateType;
    private String language;
    private boolean showPhoto;
    private String photo;
    private PersonalInfo personalInfo;
    private List<Experience> experiences;
    private List<Education> education;
    private List<Project> projects;
    private List<String> skills;
    private List<String> languages;
}
