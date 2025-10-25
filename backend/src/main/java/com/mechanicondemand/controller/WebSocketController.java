package com.mechanicondemand.controller;

import com.mechanicondemand.dto.NotificationMessage;
import lombok.extern.slf4j.Slf4j;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;

@Controller
@Slf4j
public class WebSocketController {

    @MessageMapping("/hello")
    @SendTo("/topic/greetings")
    public NotificationMessage greeting(NotificationMessage message) {
        log.info("Received message: {}", message);
        return message;
    }
}



