package com.faithspark.dto.response;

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
public class ConversationResponse {

    private UUID userId;
    private String userName;
    private String userProfileImage;
    private String lastMessage;
    private LocalDateTime lastMessageTime;
    private Integer unreadCount;
}
