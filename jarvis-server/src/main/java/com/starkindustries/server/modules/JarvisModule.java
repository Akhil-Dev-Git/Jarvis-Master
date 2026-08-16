package com.starkindustries.server.modules;

public interface JarvisModule {
    String getCategoryName();
    boolean canHandle(String command);
    String handleCommand(String command);
}
