package com.starkindustries.cli;

import java.util.Scanner;
import java.util.Arrays;
import java.util.List;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

public class JarvisCliApplication {

    private static final String RESET = "\u001B[0m";
    private static final String CYAN = "\u001B[36m";
    private static final String MAGENTA = "\u001B[35m";
    private static final String RED = "\u001B[31m";

    private static final String PROMPT_CHAR = "~>";
    private static final String SERVER_URL = "http://localhost:8080/api/command";
    
    private boolean firstReaction = true;
    private String promptText;
    private HttpClient httpClient;

    public JarvisCliApplication() {
        this.promptText = MAGENTA + PROMPT_CHAR + " Yes, Sir? What can I do for you?\n" + RESET;
        this.httpClient = HttpClient.newHttpClient();
    }

    public void start() {
        printFirstReaction();

        Scanner scanner = new Scanner(System.in);
        while (true) {
            System.out.print(promptText);
            String line = scanner.nextLine().trim();

            if (line.isEmpty()) {
                continue;
            }

            if (isExitCommand(line)) {
                System.out.println(CYAN + "Shutting down core systems... Goodbye, Sir." + RESET);
                break;
            }

            processCommand(line);
            updatePromptAfterCommand();
        }
        scanner.close();
    }

    private void printFirstReaction() {
        if (firstReaction) {
            System.out.println(CYAN + "J.A.R.V.I.S.'s sound is by default disabled, Sir." + RESET);
            System.out.println(CYAN + "In order to let me talk out loud type: " + RESET + MAGENTA + "enable sound" + RESET);
            System.out.println(CYAN + "Type 'help' for a list of available actions, Sir." + RESET);
        }
    }

    private boolean isExitCommand(String line) {
        List<String> exitCommands = Arrays.asList("exit", "quit", "goodbye");
        return exitCommands.contains(line.toLowerCase());
    }

    private void processCommand(String line) {
        // Build simple JSON manually to avoid Jackson dependency in CLI module for now
        String jsonPayload = "{\"command\":\"" + line.replace("\"", "\\\"") + "\"}";

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(SERVER_URL))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(jsonPayload))
                .build();

        try {
            HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
            
            if (response.statusCode() == 200) {
                // Parse simple JSON manually {"reply":"..."}
                String body = response.body();
                String replyText = extractReply(body);
                System.out.println(CYAN + replyText + RESET);
            } else {
                System.out.println(RED + "Connection to core systems failed (HTTP " + response.statusCode() + ")." + RESET);
            }
        } catch (Exception e) {
            System.out.println(RED + "Error communicating with the backend server. Is it running?" + RESET);
            System.out.println(RED + e.getMessage() + RESET);
        }
    }
    
    private String extractReply(String json) {
        // Quick and dirty manual JSON extraction for {"reply":"text"}
        if (json.contains("\"reply\":\"")) {
            int start = json.indexOf("\"reply\":\"") + 9;
            int end = json.lastIndexOf("\"");
            if (start < end) {
                return json.substring(start, end);
            }
        }
        return json;
    }

    private void updatePromptAfterCommand() {
        if (firstReaction) {
            this.promptText = MAGENTA + PROMPT_CHAR + " What can I do for you, Sir?\n" + RESET;
            this.firstReaction = false;
        }
    }

    public static void main(String[] args) {
        JarvisCliApplication app = new JarvisCliApplication();
        app.start();
    }
}
