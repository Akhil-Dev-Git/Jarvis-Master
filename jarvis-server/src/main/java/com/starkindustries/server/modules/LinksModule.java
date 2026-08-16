package com.starkindustries.server.modules;

import org.springframework.stereotype.Component;

@Component
public class LinksModule implements JarvisModule {
    @Override
    public String getCategoryName() { return "Links"; }
    
    @Override
    public boolean canHandle(String command) { return command.startsWith("module:Links"); }
    
    @Override
    public String handleCommand(String command) {
        return "EXTERNAL NETWORK & LINKS:\\n" +
               "-------------------------\\n" +
               "Uplink established. Signal strength optimal.\\n" +
               "- Latency & Bandwidth Stress Testing\\n" +
               "- DNS Resolution & WHOIS Tracking\\n" +
               "- cURL HTTP Subsystem Protocol\\n" +
               "- Website Heartbeat Monitoring\\n" +
               "\\n" +
               "Where shall I direct the connection, Sir?";
    }
}
