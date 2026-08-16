package com.starkindustries.server.modules;

import org.springframework.stereotype.Component;

@Component
public class MultimediaModule implements JarvisModule {
    @Override
    public String getCategoryName() { return "Multimedia"; }
    
    @Override
    public boolean canHandle(String command) { return command.startsWith("module:Multimedia"); }
    
    @Override
    public String handleCommand(String command) {
        return "MULTIMEDIA INTERFACE:\\n" +
               "---------------------\\n" +
               "Audio-visual arrays are engaged.\\n" +
               "- Acoustic Environment Recognition\\n" +
               "- Global Lyric Synchronization\\n" +
               "- Real-time Video Stream Playback\\n" +
               "\\n" +
               "What shall we watch or listen to, Sir?";
    }
}
