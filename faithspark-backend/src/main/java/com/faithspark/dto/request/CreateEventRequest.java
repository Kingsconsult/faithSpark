package com.faithspark.dto.request;

import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CreateEventRequest {

    @NotBlank(message = "Event title is required")
    @Size(max = 200, message = "Title must be less than 200 characters")
    private String title;

    @NotBlank(message = "Event description is required")
    @Size(max = 2000, message = "Description must be less than 2000 characters")
    private String description;

    @NotBlank(message = "Event type is required")
    @Pattern(regexp = "bible_study|prayer_meeting|worship|service|social|retreat|other",
            message = "Invalid event type")
    private String eventType;

    @NotNull(message = "Start time is required")
    @Future(message = "Event must be in the future")
    private LocalDateTime startTime;

    private LocalDateTime endTime;

    @NotNull(message = "Please specify if event is online")
    private Boolean isOnline;

    private String locationName;
    private String locationAddress;
    private String onlineLink;

    @Min(value = 2, message = "Minimum 2 participants required")
    @Max(value = 1000, message = "Maximum 1000 participants allowed")
    private Integer maxParticipants;

    private String imageUrl;
}
