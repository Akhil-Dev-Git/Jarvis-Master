package com.starkindustries.server.modules;

import org.springframework.stereotype.Component;

@Component
public class InfoModule implements JarvisModule {
    @Override
    public String getCategoryName() { return "INFO"; }
    
    @Override
    public boolean canHandle(String command) { return command.startsWith("module:INFO"); }
    
    @Override
    public String handleCommand(String command) {
        return "GLOBAL INFORMATION DIRECTORY:\\n" +
               "-----------------------------\\n" +
               "Accessing public databanks.\\n" +
               "- Geo-Political Status & National Specs\\n" +
               "- Historical Event Archives\\n" +
               "- Live News Feeds & Financial Markets\\n" +
               "- User Bio-Metrics & System Registry\\n" +
               "\\n" +
               "What data are you looking for, Sir?";
    }
}
