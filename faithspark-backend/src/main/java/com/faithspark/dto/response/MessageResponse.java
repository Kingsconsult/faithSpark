package com.faithspark.dto.response;

import com.faithspark.model.Message;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MessageResponse {

    private UUID id;
    private UUID senderId;
    private String senderName;
    private UUID receiverId;
    private String receiverName;
    private String content;
    private Boolean isRead;
    private LocalDateTime sentAt;

    public static MessageResponse fromMessage(Message message) {
        return MessageResponse.builder()
                .id(message.getId())
                .senderId(message.getSender().getId())
                .senderName(message.getSender().getFirstName())
                .receiverId(message.getReceiver().getId())
                .receiverName(message.getReceiver().getFirstName())
                .content(message.getContent())
                .isRead(message.getIsRead())
                .sentAt(message.getCreatedAt())
                .build();
    }
}
