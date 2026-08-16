package com.starkindustries.server.controller;

import com.starkindustries.core.dto.CommandRequest;
import com.starkindustries.core.dto.CommandResponse;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class CommandController {

    @PostMapping("/command")
    public CommandResponse handleCommand(@RequestBody CommandRequest request) {
        String input = request.getCommand().toLowerCase();
        System.out.println("Received command from client: " + input);

        // Simple stub logic for now
        String reply;
        if (input.equals("enable sound")) {
            reply = "Audio output systems enabled.";
        } else if (input.startsWith("calculate")) {
            reply = "Processing calculation...";
        } else if (input.equals("status")) {
            reply = "[Core Status] Server is online and responding to CLI.";
        } else if (input.equals("help")) {
            reply = "Available commands: status, enable sound, calculate";
        } else {
            reply = "I'm sorry Sir, I could not identify your command: " + request.getCommand();
        }

        return new CommandResponse(reply);
    }
}
