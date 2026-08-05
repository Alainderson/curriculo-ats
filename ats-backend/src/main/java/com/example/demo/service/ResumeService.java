package com.example.demo.service;

import com.example.demo.model.ResumeData;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.thymeleaf.TemplateEngine;
import org.thymeleaf.context.Context;
import org.xhtmlrenderer.pdf.ITextRenderer;
import org.xhtmlrenderer.extend.ReplacedElementFactory;
import com.example.demo.config.Base64ReplacedElementFactory;

import java.io.ByteArrayOutputStream;
import java.util.Arrays;
import java.util.List;

@Service
public class ResumeService {

    @Autowired
    private TemplateEngine templateEngine;

    private static final List<String> ALLOWED_TEMPLATES = Arrays.asList("ats", "europass", "modern", "executive", "minimalist");

    public byte[] generateResumePdf(ResumeData data) throws Exception {
        Context context = new Context();
        context.setVariable("resume", data);
        context.setVariable("i18n", com.example.demo.util.Translations.get(data.getLanguage()));

        // 2. Resolve template type
        String templateType = data.getTemplateType();
        if (templateType == null || templateType.trim().isEmpty()) {
            templateType = "ats";
        } else {
            templateType = templateType.trim().toLowerCase();
        }

        if (!ALLOWED_TEMPLATES.contains(templateType)) {
            templateType = "ats"; // Fallback to ATS
        }

        String templateName = "resume-" + templateType;

        // 3. Render HTML template to a String
        String htmlContent = templateEngine.process(templateName, context);

        // 4. Compile HTML to PDF using Flying Saucer
        try (ByteArrayOutputStream outputStream = new ByteArrayOutputStream()) {
            ITextRenderer renderer = new ITextRenderer();
            
            // Set custom element factory to parse inline base64 images
            ReplacedElementFactory elementFactory = new Base64ReplacedElementFactory(
                renderer.getSharedContext().getReplacedElementFactory()
            );
            renderer.getSharedContext().setReplacedElementFactory(elementFactory);
            
            // Set document content
            renderer.setDocumentFromString(htmlContent);
            renderer.layout();
            renderer.createPDF(outputStream);
            
            return outputStream.toByteArray();
        }
    }
}
