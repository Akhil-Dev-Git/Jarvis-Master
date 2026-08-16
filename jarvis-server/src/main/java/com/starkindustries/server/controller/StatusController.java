package com.starkindustries.server.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.lang.management.ManagementFactory;
import java.lang.management.OperatingSystemMXBean;
import java.util.HashMap;
import java.util.Map;
import java.util.Random;

@RestController
@RequestMapping("/api")
public class StatusController {

    private final Random random = new Random();

    @GetMapping("/status")
    public Map<String, Object> getStatus() {
        Map<String, Object> status = new HashMap<>();
        
        OperatingSystemMXBean osBean = ManagementFactory.getOperatingSystemMXBean();
        
        // Basic JVM memory stats
        Runtime runtime = Runtime.getRuntime();
        long totalMemory = runtime.totalMemory();
        long freeMemory = runtime.freeMemory();
        long usedMemory = totalMemory - freeMemory;
        
        status.put("cpu_percent", random.nextDouble() * 20 + 5); // Mock CPU %
        status.put("memory_total", totalMemory);
        status.put("memory_used", usedMemory);
        status.put("memory_percent", ((double) usedMemory / totalMemory) * 100);
        
        // Mock network data
        status.put("bytes_sent", random.nextInt(1000000));
        status.put("bytes_recv", random.nextInt(1000000));
        
        return status;
    }
}
