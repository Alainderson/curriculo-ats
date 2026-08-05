package com.example.demo.config;

import org.xhtmlrenderer.extend.FSImage;
import org.xhtmlrenderer.extend.ReplacedElement;
import org.xhtmlrenderer.extend.ReplacedElementFactory;
import org.xhtmlrenderer.extend.UserAgentCallback;
import org.xhtmlrenderer.layout.LayoutContext;
import org.xhtmlrenderer.pdf.ITextFSImage;
import org.xhtmlrenderer.pdf.ITextImageElement;
import org.xhtmlrenderer.render.BlockBox;
import org.xhtmlrenderer.simple.extend.FormSubmissionListener;
import com.lowagie.text.Image;
import java.util.Base64;
import org.w3c.dom.Element;

public class Base64ReplacedElementFactory implements ReplacedElementFactory {
    private final ReplacedElementFactory delegate;

    public Base64ReplacedElementFactory(ReplacedElementFactory delegate) {
        this.delegate = delegate;
    }

    @Override
    public ReplacedElement createReplacedElement(LayoutContext c, BlockBox box, UserAgentCallback uac, int cssWidth, int cssHeight) {
        Element element = box.getElement();
        if (element != null && "img".equals(element.getNodeName())) {
            String src = element.getAttribute("src");
            if (src != null) {
                if (src.startsWith("data:image/")) {
                    try {
                        String base64Content = src.substring(src.indexOf(",") + 1);
                        byte[] decoded = Base64.getDecoder().decode(base64Content);
                        Image image = Image.getInstance(decoded);
                        FSImage fsImage = new ITextFSImage(image);
                        if (cssWidth != -1 || cssHeight != -1) {
                            fsImage.scale(cssWidth, cssHeight);
                        }
                        return new ITextImageElement(fsImage);
                    } catch (Exception e) {
                        e.printStackTrace();
                    }
                } else if (src.equals("/profile.jpg") || src.equals("profile.jpg") || src.endsWith("/profile.jpg")) {
                    try {
                        java.io.InputStream is = getClass().getResourceAsStream("/static/profile.jpg");
                        if (is != null) {
                            byte[] bytes = is.readAllBytes();
                            Image image = Image.getInstance(bytes);
                            FSImage fsImage = new ITextFSImage(image);
                            if (cssWidth != -1 || cssHeight != -1) {
                                fsImage.scale(cssWidth, cssHeight);
                            }
                            return new ITextImageElement(fsImage);
                        }
                    } catch (Exception e) {
                        e.printStackTrace();
                    }
                }
            }
        }
        return delegate.createReplacedElement(c, box, uac, cssWidth, cssHeight);
    }

    @Override
    public void reset() {
        delegate.reset();
    }

    @Override
    public void remove(Element e) {
        delegate.remove(e);
    }

    @Override
    public void setFormSubmissionListener(FormSubmissionListener listener) {
        delegate.setFormSubmissionListener(listener);
    }
}
