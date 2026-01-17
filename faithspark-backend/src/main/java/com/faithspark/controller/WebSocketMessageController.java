package com.faithspark.controller;

import com.faithspark.dto.request.SendMessageRequest;
import com.faithspark.dto.response.MessageResponse;
import com.faithspark.service.MessageService;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

import java.security.Principal;
import java.util.UUID;

@Controller
@RequiredArgsConstructor
public class WebSocketMessageController {

    private final MessageService messageService;
    private final SimpMessagingTemplate messagingTemplate;

    @MessageMapping("/chat.send")
    public void sendMessage(@Payload SendMessageRequest request, Principal principal) {
        try {
            // Send message through service
            MessageResponse message = messageService.sendMessage(request);

            // Broadcast to receiver
            messagingTemplate.convertAndSendToUser(
                    request.getReceiverId().toString(),
                    "/queue/messages",
                    message
            );

            // Send confirmation to sender
            messagingTemplate.convertAndSendToUser(
                    message.getSenderId().toString(),
                    "/queue/messages",
                    message
            );
        } catch (Exception e) {
            // Handle error - could send error message back to sender
            System.err.println("Error sending message: " + e.getMessage());
        }
    }
}
