package com.starkindustries.server.modules;

import org.springframework.stereotype.Component;
import java.lang.management.ManagementFactory;
import java.lang.management.OperatingSystemMXBean;

@Component
public class MaintenanceModule implements JarvisModule {
    @Override
    public String getCategoryName() { return "Maintenance"; }
    
    @Override
    public boolean canHandle(String command) { return command.startsWith("module:Maintenance"); }
    
    @Override
    public String handleCommand(String command) {
        OperatingSystemMXBean osBean = ManagementFactory.getOperatingSystemMXBean();
        double loadAvg = osBean.getSystemLoadAverage();
        int processors = osBean.getAvailableProcessors();
        
        long uptimeMs = ManagementFactory.getRuntimeMXBean().getUptime();
        long uptimeSec = uptimeMs / 1000;
        long hours = uptimeSec / 3600;
        long minutes = (uptimeSec % 3600) / 60;
        long seconds = uptimeSec % 60;
        String uptimeStr = String.format("%02d:%02d:%02d", hours, minutes, seconds);

        Runtime runtime = Runtime.getRuntime();
        long maxMemory = runtime.maxMemory() / (1024 * 1024);
        long allocatedMemory = runtime.totalMemory() / (1024 * 1024);
        long freeMemory = runtime.freeMemory() / (1024 * 1024);
        long usedMemory = allocatedMemory - freeMemory;
        double memPercent = (double) usedMemory / maxMemory * 100;

        return "MAINTENANCE PROTOCOLS ACTIVE:\\n" +
               "-----------------------------\\n" +
               "[+] Core Load Average: " + (loadAvg < 0 ? "N/A" : String.format("%.2f", loadAvg) + " (CPUs: " + processors + ")") + "\\n" +
               "[+] Memory Fragmentation: " + String.format("%.1f", memPercent) + "%\\n" +
               "[+] System Uptime: " + uptimeStr + "\\n" +
               "[+] File Management Index: Synchronized\\n" +
               "\\n" +
               "How should we proceed, Sir?";
    }
}
