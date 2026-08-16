package com.starkindustries.server.modules;

import org.springframework.stereotype.Component;

import javax.imageio.ImageIO;
import java.awt.*;
import java.awt.image.BufferedImage;
import java.io.File;
import java.text.SimpleDateFormat;
import java.util.Date;

@Component
public class VisualToolsModule implements JarvisModule {

    public VisualToolsModule() {
        // Ensure AWT can run in non-headless mode for Robot
        System.setProperty("java.awt.headless", "false");
    }

    @Override
    public String getCategoryName() { return "Visual Tools"; }
    
    @Override
    public boolean canHandle(String command) { 
        return command.startsWith("module:Visual Tools") || command.toLowerCase().contains("capture"); 
    }
    
    @Override
    public String handleCommand(String command) {
        if (command.toLowerCase().contains("capture")) {
            return takeScreenshot();
        }

        return "VISUAL TOOLKIT:\\n" +
               "---------------\\n" +
               "The optical processing engines are primed. Available tools:\\n" +
               "- 'capture' : Takes a physical screenshot of the primary monitor.\\n" +
               "- QR Code Generation & Decoding\\n" +
               "- Color Hex/RGB Matrix Conversions\\n" +
               "\\n" +
               "Type 'capture' to engage screen capture.";
    }

    private String takeScreenshot() {
        try {
            Robot robot = new Robot();
            Rectangle screenRect = new Rectangle(Toolkit.getDefaultToolkit().getScreenSize());
            BufferedImage screenFullImage = robot.createScreenCapture(screenRect);
            
            String timestamp = new SimpleDateFormat("yyyyMMdd_HHmmss").format(new Date());
            String home = System.getProperty("user.home");
            File file = new File(home + "/Desktop/JARVIS_Capture_" + timestamp + ".png");
            
            ImageIO.write(screenFullImage, "png", file);
            
            return "SCREEN CAPTURE SUCCESSFUL:\\n" +
                   "--------------------------\\n" +
                   "Image saved to: " + file.getAbsolutePath() + "\\n" +
                   "Resolution: " + screenRect.width + "x" + screenRect.height;
        } catch (AWTException ex) {
            return "SCREEN CAPTURE FAILED:\\nRobot API restricted. Please check MacOS Screen Recording permissions.";
        } catch (Exception ex) {
            return "SCREEN CAPTURE FAILED:\\n" + ex.getMessage();
        }
    }
}
