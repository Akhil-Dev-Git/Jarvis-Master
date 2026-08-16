package com.starkindustries.server;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class JarvisServerApplication {
    public static void main(String[] args) {
        SpringApplication.run(JarvisServerApplication.class, args);
        System.out.println("J.A.R.V.I.S. Core Server Initialized.");
    }
}
