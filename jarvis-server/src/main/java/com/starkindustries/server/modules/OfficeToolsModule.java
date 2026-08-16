package com.starkindustries.server.modules;

import org.springframework.stereotype.Component;

@Component
public class OfficeToolsModule implements JarvisModule {
    @Override
    public String getCategoryName() { return "Office Tools"; }
    
    @Override
    public boolean canHandle(String command) { return command.startsWith("module:Office Tools"); }
    
    @Override
    public String handleCommand(String command) {
        return "OFFICE & DOCUMENT SUITE:\\n" +
               "------------------------\\n" +
               "Document processing engines are online.\\n" +
               "- Markdown/HTML to PDF compilation\\n" +
               "- Bulk Image Optimization & Resizing\\n" +
               "- PDF Optical Character Recognition (OCR)\\n" +
               "- Local Notes & Cryptographic Dictionary\\n" +
               "\\n" +
               "Upload the target document, Sir.";
    }
}
