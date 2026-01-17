package com.faithspark.dto.response;

import com.faithspark.model.Event;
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
public class EventResponse {

    private UUID id;
    private String title;
    private String description;
    private String eventType;
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private String locationName;
    private String locationAddress;
    private Boolean isOnline;
    private String onlineLink;
    private Integer maxParticipants;
    private Integer currentParticipants;
    private UUID organizerId;
    private String organizerName;
    private Boolean isParticipating;
    private String imageUrl;
    private LocalDateTime createdAt;

    public static EventResponse fromEvent(Event event, boolean isParticipating) {
        return EventResponse.builder()
                .id(event.getId())
                .title(event.getTitle())
                .description(event.getDescription())
                .eventType(event.getEventType())
                .startTime(event.getStartTime())
                .endTime(event.getEndTime())
                .locationName(event.getLocationName())
                .locationAddress(event.getLocationAddress())
                .isOnline(event.getIsOnline())
                .onlineLink(event.getOnlineLink())
                .maxParticipants(event.getMaxParticipants())
                .currentParticipants(event.getCurrentParticipants())
                .organizerId(event.getOrganizer() != null ? event.getOrganizer().getId() : null)
                .organizerName(event.getOrganizer() != null ? event.getOrganizer().getFirstName() : null)
                .isParticipating(isParticipating)
                .imageUrl(event.getImageUrl())
                .createdAt(event.getCreatedAt())
                .build();
    }
}
