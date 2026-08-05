package com.example.demo.util;

import java.util.HashMap;
import java.util.Map;

public class Translations {
    private static final Map<String, Map<String, String>> LANGUAGES = new HashMap<>();

    static {
        // PT-BR
        Map<String, String> ptBr = new HashMap<>();
        ptBr.put("summary_ats", "Resumo Profissional");
        ptBr.put("summary_europass", "Sobre mim");
        ptBr.put("summary_modern", "Resumo Profissional");
        ptBr.put("summary_executive", "Resumo Executivo");
        ptBr.put("summary_minimalist", "Resumo Profissional");
        ptBr.put("experience_ats", "Experiência Profissional");
        ptBr.put("experience_europass", "Experiência Profissional");
        ptBr.put("experience_modern", "Experiência");
        ptBr.put("experience_executive", "Experiência Profissional");
        ptBr.put("experience_minimalist", "Experiência");
        ptBr.put("education_ats", "Formação Acadêmica");
        ptBr.put("education_europass", "Educação e Formação");
        ptBr.put("education_modern", "Formação Acadêmica");
        ptBr.put("education_executive", "Formação Acadêmica");
        ptBr.put("education_minimalist", "Formação Acadêmica");
        ptBr.put("projects_ats", "Projetos");
        ptBr.put("projects_europass", "Projetos");
        ptBr.put("projects_modern", "Projetos");
        ptBr.put("projects_executive", "Projetos Relevantes");
        ptBr.put("projects_minimalist", "Projetos");
        ptBr.put("skills_ats", "Competências");
        ptBr.put("skills_europass", "Competências");
        ptBr.put("skills_modern", "Competências");
        ptBr.put("skills_executive", "Competências");
        ptBr.put("skills_minimalist", "Competências");
        ptBr.put("languages_ats", "Idiomas");
        ptBr.put("languages_europass", "Idiomas");
        ptBr.put("languages_modern", "Idiomas");
        ptBr.put("languages_executive", "Idiomas");
        ptBr.put("languages_minimalist", "Idiomas");
        ptBr.put("contact_ats", "Contato");
        ptBr.put("contact_europass", "Contato");
        ptBr.put("contact_modern", "Contato");
        ptBr.put("contact_executive", "Contato");
        ptBr.put("contact_minimalist", "Contato");
        ptBr.put("present", "Presente");
        ptBr.put("in_connector", "em");
        ptBr.put("at_connector", "na");
        ptBr.put("lbl_email", "E-mail: ");
        ptBr.put("lbl_phone", "Telefone: ");
        ptBr.put("lbl_location", "Endereço: ");
        LANGUAGES.put("pt-br", ptBr);

        // PT-PT
        Map<String, String> ptPt = new HashMap<>();
        ptPt.put("summary_ats", "Resumo Profissional");
        ptPt.put("summary_europass", "Sobre mim");
        ptPt.put("summary_modern", "Resumo Profissional");
        ptPt.put("summary_executive", "Resumo Executivo");
        ptPt.put("summary_minimalist", "Resumo Profissional");
        ptPt.put("experience_ats", "Experiência Profissional");
        ptPt.put("experience_europass", "Experiência Profissional");
        ptPt.put("experience_modern", "Experiência");
        ptPt.put("experience_executive", "Experiência Profissional");
        ptPt.put("experience_minimalist", "Experiência");
        ptPt.put("education_ats", "Percurso Académico");
        ptPt.put("education_europass", "Educação e Formação");
        ptPt.put("education_modern", "Percurso Académico");
        ptPt.put("education_executive", "Percurso Académico");
        ptPt.put("education_minimalist", "Percurso Académico");
        ptPt.put("projects_ats", "Projetos");
        ptPt.put("projects_europass", "Projetos");
        ptPt.put("projects_modern", "Projetos");
        ptPt.put("projects_executive", "Projetos Relevantes");
        ptPt.put("projects_minimalist", "Projetos");
        ptPt.put("skills_ats", "Competências");
        ptPt.put("skills_europass", "Competências");
        ptPt.put("skills_modern", "Competências");
        ptPt.put("skills_executive", "Competências");
        ptPt.put("skills_minimalist", "Competências");
        ptPt.put("languages_ats", "Idiomas");
        ptPt.put("languages_europass", "Idiomas");
        ptPt.put("languages_modern", "Idiomas");
        ptPt.put("languages_executive", "Idiomas");
        ptPt.put("languages_minimalist", "Idiomas");
        ptPt.put("contact_ats", "Contacto");
        ptPt.put("contact_europass", "Contacto");
        ptPt.put("contact_modern", "Contacto");
        ptPt.put("contact_executive", "Contacto");
        ptPt.put("contact_minimalist", "Contacto");
        ptPt.put("present", "Presente");
        ptPt.put("in_connector", "em");
        ptPt.put("at_connector", "na");
        ptPt.put("lbl_email", "E-mail: ");
        ptPt.put("lbl_phone", "Telefone: ");
        ptPt.put("lbl_location", "Morada: ");
        LANGUAGES.put("pt-pt", ptPt);

        // EN
        Map<String, String> en = new HashMap<>();
        en.put("summary_ats", "Professional Summary");
        en.put("summary_europass", "About Me");
        en.put("summary_modern", "Profile");
        en.put("summary_executive", "Executive Summary");
        en.put("summary_minimalist", "Summary");
        en.put("experience_ats", "Experience");
        en.put("experience_europass", "Work Experience");
        en.put("experience_modern", "Experience");
        en.put("experience_executive", "Professional Experience");
        en.put("experience_minimalist", "Experience");
        en.put("education_ats", "Education");
        en.put("education_europass", "Education and Training");
        en.put("education_modern", "Education");
        en.put("education_executive", "Education");
        en.put("education_minimalist", "Education");
        en.put("projects_ats", "Projects");
        en.put("projects_europass", "Projects");
        en.put("projects_modern", "Projects");
        en.put("projects_executive", "Selected Projects");
        en.put("projects_minimalist", "Projects");
        en.put("skills_ats", "Skills");
        en.put("skills_europass", "Personal Skills");
        en.put("skills_modern", "Skills");
        en.put("skills_executive", "Core Competencies");
        en.put("skills_minimalist", "Skills");
        en.put("languages_ats", "Languages");
        en.put("languages_europass", "Languages");
        en.put("languages_modern", "Languages");
        en.put("languages_executive", "Languages");
        en.put("languages_minimalist", "Languages");
        en.put("contact_ats", "Contact");
        en.put("contact_europass", "Contact");
        en.put("contact_modern", "Contact");
        en.put("contact_executive", "Contact");
        en.put("contact_minimalist", "Contact");
        en.put("present", "Present");
        en.put("in_connector", "in");
        en.put("at_connector", "at");
        en.put("lbl_email", "Email: ");
        en.put("lbl_phone", "Phone: ");
        en.put("lbl_location", "Address: ");
        LANGUAGES.put("en", en);

        // ES
        Map<String, String> es = new HashMap<>();
        es.put("summary_ats", "Resumen Profesional");
        es.put("summary_europass", "Sobre mí");
        es.put("summary_modern", "Perfil");
        es.put("summary_executive", "Resumen Ejecutivo");
        es.put("summary_minimalist", "Resumen Profesional");
        es.put("experience_ats", "Experiencia");
        es.put("experience_europass", "Experiencia Profesional");
        es.put("experience_modern", "Experiencia");
        es.put("experience_executive", "Experiencia Profesional");
        es.put("experience_minimalist", "Experiencia");
        es.put("education_ats", "Formación Académica");
        es.put("education_europass", "Educación y Formación");
        es.put("education_modern", "Formación Académica");
        es.put("education_executive", "Formación Académica");
        es.put("education_minimalist", "Formación Académica");
        es.put("projects_ats", "Proyectos");
        es.put("projects_europass", "Proyectos");
        es.put("projects_modern", "Proyectos");
        es.put("projects_executive", "Proyectos Seleccionados");
        es.put("projects_minimalist", "Proyectos");
        es.put("skills_ats", "Competencias");
        es.put("skills_europass", "Competencias");
        es.put("skills_modern", "Competencias");
        es.put("skills_executive", "Competencias");
        es.put("skills_minimalist", "Competencias");
        es.put("languages_ats", "Idiomas");
        es.put("languages_europass", "Idiomas");
        es.put("languages_modern", "Idiomas");
        es.put("languages_executive", "Idiomas");
        es.put("languages_minimalist", "Idiomas");
        es.put("contact_ats", "Contacto");
        es.put("contact_europass", "Contacto");
        es.put("contact_modern", "Contacto");
        es.put("contact_executive", "Contacto");
        es.put("contact_minimalist", "Contacto");
        es.put("present", "Presente");
        es.put("in_connector", "en");
        es.put("at_connector", "en");
        es.put("lbl_email", "Correo electrónico: ");
        es.put("lbl_phone", "Teléfono: ");
        es.put("lbl_location", "Dirección: ");
        LANGUAGES.put("es", es);
    }

    public static Map<String, String> get(String lang) {
        if (lang == null) {
            return LANGUAGES.get("pt-br");
        }
        String normalized = lang.trim().toLowerCase();
        if (LANGUAGES.containsKey(normalized)) {
            return LANGUAGES.get(normalized);
        }
        // Fallback checks
        if (normalized.startsWith("pt")) {
            if (normalized.contains("pt") && normalized.contains("pt")) {
                // pt-pt
                return LANGUAGES.get("pt-pt");
            }
            return LANGUAGES.get("pt-br");
        }
        if (normalized.startsWith("es")) {
            return LANGUAGES.get("es");
        }
        if (normalized.startsWith("en")) {
            return LANGUAGES.get("en");
        }
        return LANGUAGES.get("pt-br"); // Default fallback
    }
}
