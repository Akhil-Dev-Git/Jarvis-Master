package com.starkindustries.server.websocket;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.starkindustries.server.modules.JarvisModule;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.handler.TextWebSocketHandler;

import java.lang.management.ManagementFactory;
import java.lang.management.OperatingSystemMXBean;
import java.util.List;

@Component
public class JarvisWebSocketHandler extends TextWebSocketHandler {

    private final ObjectMapper mapper = new ObjectMapper();
    private final List<JarvisModule> modules;

    @Autowired
    public JarvisWebSocketHandler(List<JarvisModule> modules) {
        this.modules = modules;
    }

    @Override
    public void afterConnectionEstablished(WebSocketSession session) throws Exception {
        ObjectNode systemMessage = mapper.createObjectNode();
        systemMessage.put("type", "system");
        systemMessage.put("message", "Core systems online. Module Registry loaded. J.A.R.V.I.S. technical protocols initialized.");
        systemMessage.put("assistant_name", "J.A.R.V.I.S.");
        session.sendMessage(new TextMessage(systemMessage.toString()));
    }

    @Override
    protected void handleTextMessage(WebSocketSession session, TextMessage message) throws Exception {
        JsonNode payload = mapper.readTree(message.getPayload());
        String type = payload.has("type") ? payload.get("type").asText() : "";
        String assistant = payload.has("assistant_name") ? payload.get("assistant_name").asText() : "J.A.R.V.I.S.";

        if ("change_personality".equals(type)) {
            String name = payload.get("name").asText();
            ObjectNode response = mapper.createObjectNode();
            response.put("type", "system");
            response.put("message", "Personality swapped to " + name);
            response.put("assistant_name", name);
            session.sendMessage(new TextMessage(response.toString()));
            return;
        }

        if ("command".equals(type)) {
            String text = payload.get("text").asText();
            
            // Send thinking status
            ObjectNode thinking = mapper.createObjectNode();
            thinking.put("type", "status");
            thinking.put("status", "thinking");
            session.sendMessage(new TextMessage(thinking.toString()));

            // Simulate processing delay
            Thread.sleep(800);

            // Respond
            ObjectNode response = mapper.createObjectNode();
            response.put("type", "response");
            
            String reply = processCommand(text, assistant);
            response.put("text", reply);
            response.put("assistant_name", assistant);
            
            session.sendMessage(new TextMessage(response.toString()));
        }
    }

    private String processCommand(String text, String assistant) {
        // First check dynamic modules
        for (JarvisModule module : modules) {
            if (module.canHandle(text)) {
                return module.handleCommand(text);
            }
        }

        // Fallback core commands
        String lower = text.toLowerCase();
        if (lower.contains("system info") || lower.contains("diagnostics") || lower.contains("status")) {
            return getSystemDiagnostics();
        } else if (lower.contains("scan network") || lower.contains("network")) {
            return getNetworkScan();
        } else if (lower.contains("countermeasure") || lower.contains("lockdown")) {
            return deployCountermeasures();
        } else if (lower.contains("weather")) {
            return "Current atmospheric conditions: 69°F (20.5°C). Relative humidity at 42%. Visibility optimal. No incoming storms detected, Sir.";
        } else if (lower.contains("hello") || lower.contains("hi")) {
            return "Greetings, Sir. Core systems are nominal. Mainframe is awaiting your directives.";
        } else if (lower.contains("thank you") || lower.contains("thanks")) {
            return "You are very welcome, Sir.";
        } else {
            return "Command unverified: '" + text + "'. I have logged it for manual review, Sir.";
        }
    }

    private String getSystemDiagnostics() {
        OperatingSystemMXBean osBean = ManagementFactory.getOperatingSystemMXBean();
        Runtime runtime = Runtime.getRuntime();

        long maxMemory = runtime.maxMemory() / (1024 * 1024);
        long allocatedMemory = runtime.totalMemory() / (1024 * 1024);
        long freeMemory = runtime.freeMemory() / (1024 * 1024);
        int availableProcessors = osBean.getAvailableProcessors();
        String osName = osBean.getName();
        String osArch = osBean.getArch();
        String osVersion = osBean.getVersion();

        return String.format(
            "SYSTEM DIAGNOSTICS:\\n" +
            "-------------------\\n" +
            "OS: %s (v%s) [%s]\\n" +
            "Logical Processors: %d\\n" +
            "JVM Max Memory: %d MB\\n" +
            "JVM Allocated: %d MB\\n" +
            "JVM Free: %d MB\\n" +
            "Threads Active: %d\\n" +
            "Status: ALL SYSTEMS NOMINAL",
            osName, osVersion, osArch,
            availableProcessors,
            maxMemory, allocatedMemory, freeMemory,
            Thread.activeCount()
        );
    }

    private String getNetworkScan() {
        return "INITIATING NETWORK SCAN...\\n" +
               "--------------------------\\n" +
               "[+] Port 80: OPEN (HTTP)\\n" +
               "[+] Port 443: OPEN (HTTPS)\\n" +
               "[+] Port 3000: OPEN (UI Server)\\n" +
               "[+] Port 8080: OPEN (Core AI API)\\n" +
               "[-] Port 22: FILTERED (SSH)\\n" +
               "--------------------------\\n" +
               "Scan complete. No hostile intrusions detected.";
    }

    private String deployCountermeasures() {
        return "WARNING: COUNTERMEASURES ENGAGED.\\n" +
               "1. Severing external unencrypted connections... [DONE]\\n" +
               "2. Encrypting local datastores (AES-256)... [DONE]\\n" +
               "3. Booting auxiliary firewalls... [DONE]\\n" +
               "4. Archiving session logs to secure vault... [DONE]\\n" +
               "System is now in Lockdown Mode, Sir.";
    }
}
