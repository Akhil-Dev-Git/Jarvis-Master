package com.starkindustries.server.modules;

import org.springframework.stereotype.Component;
import java.io.IOException;

@Component
public class GeneralModule implements JarvisModule {
    @Override
    public String getCategoryName() { return "General"; }
    
    @Override
    public boolean canHandle(String command) { 
        return command.startsWith("module:General") || command.toLowerCase().startsWith("open "); 
    }
    
    @Override
    public String handleCommand(String command) {
        if (command.toLowerCase().startsWith("open ")) {
            String appName = command.substring(5).trim();
            return launchApplication(appName);
        }

        return "GENERAL SYSTEMS:\\n" +
               "----------------\\n" +
               "[+] Calendar & Reminders: Loaded\\n" +
               "[+] Regional Weather Forecast: 69°F, Clear\\n" +
               "[+] Mac Application Launcher: Online (Type 'open Safari')\\n" +
               "\\n" +
               "Awaiting your command, Sir.";
    }

    private String launchApplication(String appName) {
        try {
            // Using Mac OS 'open -a' command
            String[] cmd = {"open", "-a", appName};
            Runtime.getRuntime().exec(cmd);
            return "APPLICATION LAUNCHED:\\n" +
                   "---------------------\\n" +
                   "Successfully executed launch sequence for: " + appName + "\\n" +
                   "Awaiting further instructions, Sir.";
        } catch (IOException e) {
            return "LAUNCH FAILED:\\n" +
                   "----------------\\n" +
                   "Unable to locate or launch application: " + appName + "\\n" +
                   "Error: " + e.getMessage();
        }
    }
}
