package com.starkindustries.core.dto;

public class CommandResponse {
    private String reply;

    public CommandResponse() {}

    public CommandResponse(String reply) {
        this.reply = reply;
    }

    public String getReply() {
        return reply;
    }

    public void setReply(String reply) {
        this.reply = reply;
    }
}
