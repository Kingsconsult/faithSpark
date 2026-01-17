package com.faithspark.service;

import com.faithspark.dto.request.SendMessageRequest;
import com.faithspark.dto.response.ConversationResponse;
import com.faithspark.dto.response.MessageResponse;
import com.faithspark.model.Match;
import com.faithspark.model.Message;
import com.faithspark.model.User;
import com.faithspark.repository.MatchRepository;
import com.faithspark.repository.MessageRepository;
import com.faithspark.repository.UserRepository;
import com.faithspark.security.CustomUserDetails;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MessageService {

    private final MessageRepository messageRepository;
    private final UserRepository userRepository;
    private final MatchRepository matchRepository;

    @Transactional
    public MessageResponse sendMessage(SendMessageRequest request) {
        CustomUserDetails userDetails = (CustomUserDetails) SecurityContextHolder.getContext()
                .getAuthentication().getPrincipal();

        UUID senderId = userDetails.getId();

        User sender = userRepository.findById(senderId)
                .orElseThrow(() -> new RuntimeException("Sender not found"));

        User receiver = userRepository.findById(request.getReceiverId())
                .orElseThrow(() -> new RuntimeException("Receiver not found"));

        // Check if users are matched
        Match match = matchRepository.findMatchBetweenUsers(senderId, request.getReceiverId())
                .orElseThrow(() -> new RuntimeException("You can only message users you've matched with"));

        // Verify it's a mutual match
        if (!"matched".equals(match.getStatus())) {
            throw new RuntimeException("You can only message users you've matched with");
        }

        Message message = Message.builder()
                .match(match)
                .sender(sender)
                .receiver(receiver)
                .content(request.getContent())
                .isRead(false)
                .build();

        message = messageRepository.save(message);
        return MessageResponse.fromMessage(message);
    }

    @Transactional(readOnly = true)
    public List<ConversationResponse> getConversations() {
        CustomUserDetails userDetails = (CustomUserDetails) SecurityContextHolder.getContext()
                .getAuthentication().getPrincipal();

        UUID currentUserId = userDetails.getId();

        // Get all matched users
        List<Match> matches = matchRepository.findUserMatches(currentUserId);

        // Build conversation responses for each match
        return matches.stream()
                .map(match -> {
                    // Determine the conversation partner
                    User partner = match.getUser1().getId().equals(currentUserId)
                            ? match.getUser2()
                            : match.getUser1();
                    UUID partnerId = partner.getId();

                    // Get messages for this conversation
                    List<Message> messages = messageRepository.findConversationBetween(currentUserId, partnerId);

                    if (messages.isEmpty()) {
                        // No messages yet, but they're matched
                        return ConversationResponse.builder()
                                .userId(partnerId)
                                .userName(partner.getFirstName())
                                .userProfileImage(partner.getProfileImageUrl())
                                .lastMessage("You matched! Say hi 👋")
                                .lastMessageTime(match.getMatchedAt())
                                .unreadCount(0)
                                .build();
                    }

                    // Get last message
                    Message lastMessage = messages.get(messages.size() - 1);

                    // Count unread messages
                    long unreadCount = messages.stream()
                            .filter(m -> m.getReceiver().getId().equals(currentUserId) && !m.getIsRead())
                            .count();

                    return ConversationResponse.builder()
                            .userId(partnerId)
                            .userName(partner.getFirstName())
                            .userProfileImage(partner.getProfileImageUrl())
                            .lastMessage(lastMessage.getContent())
                            .lastMessageTime(lastMessage.getCreatedAt())
                            .unreadCount((int) unreadCount)
                            .build();
                })
                .sorted(Comparator.comparing(ConversationResponse::getLastMessageTime).reversed())
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<MessageResponse> getConversationMessages(UUID otherUserId) {
        CustomUserDetails userDetails = (CustomUserDetails) SecurityContextHolder.getContext()
                .getAuthentication().getPrincipal();

        UUID currentUserId = userDetails.getId();

        List<Message> messages = messageRepository.findConversationBetween(currentUserId, otherUserId);

        return messages.stream()
                .map(MessageResponse::fromMessage)
                .collect(Collectors.toList());
    }

    @Transactional
    public void markAsRead(UUID messageId) {
        Message message = messageRepository.findById(messageId)
                .orElseThrow(() -> new RuntimeException("Message not found"));

        message.setIsRead(true);
        messageRepository.save(message);
    }
}
