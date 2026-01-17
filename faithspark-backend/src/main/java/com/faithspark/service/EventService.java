package com.faithspark.service;

import com.faithspark.dto.request.CreateEventRequest;
import com.faithspark.dto.response.EventResponse;
import com.faithspark.model.Event;
import com.faithspark.model.EventParticipant;
import com.faithspark.model.User;
import com.faithspark.repository.EventParticipantRepository;
import com.faithspark.repository.EventRepository;
import com.faithspark.repository.UserRepository;
import com.faithspark.security.CustomUserDetails;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class EventService {

    private final EventRepository eventRepository;
    private final UserRepository userRepository;
    private final EventParticipantRepository eventParticipantRepository;

    @Transactional
    public EventResponse createEvent(CreateEventRequest request) {
        CustomUserDetails userDetails = (CustomUserDetails) SecurityContextHolder.getContext()
                .getAuthentication().getPrincipal();

        User organizer = userRepository.findById(userDetails.getId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Validate online/in-person requirements
        if (request.getIsOnline() && (request.getOnlineLink() == null || request.getOnlineLink().isBlank())) {
            throw new RuntimeException("Online link is required for online events");
        }
        if (!request.getIsOnline() && (request.getLocationName() == null || request.getLocationName().isBlank())) {
            throw new RuntimeException("Location name is required for in-person events");
        }

        // Validate end time is after start time
        if (request.getEndTime() != null && request.getEndTime().isBefore(request.getStartTime())) {
            throw new RuntimeException("End time must be after start time");
        }

        Event event = Event.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .eventType(request.getEventType())
                .startTime(request.getStartTime())
                .endTime(request.getEndTime())
                .isOnline(request.getIsOnline())
                .locationName(request.getLocationName())
                .locationAddress(request.getLocationAddress())
                .onlineLink(request.getOnlineLink())
                .maxParticipants(request.getMaxParticipants())
                .currentParticipants(0)
                .imageUrl(request.getImageUrl())
                .organizer(organizer)
                .status("active")
                .build();

        event = eventRepository.save(event);
        return EventResponse.fromEvent(event, false);
    }

    @Transactional(readOnly = true)
    public List<EventResponse> getUpcomingEvents() {
        CustomUserDetails userDetails = (CustomUserDetails) SecurityContextHolder.getContext()
                .getAuthentication().getPrincipal();

        UUID currentUserId = userDetails.getId();

        // Get upcoming events (paginate to get first 50 events)
        Pageable pageable = PageRequest.of(0, 50);
        List<Event> events = eventRepository.findUpcomingEvents(LocalDateTime.now(), pageable).getContent();

        return events.stream()
                .map(event -> {
                    boolean isParticipating = eventParticipantRepository
                            .findByEventIdAndUserId(event.getId(), currentUserId)
                            .isPresent();
                    return EventResponse.fromEvent(event, isParticipating);
                })
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public EventResponse getEventById(UUID eventId) {
        CustomUserDetails userDetails = (CustomUserDetails) SecurityContextHolder.getContext()
                .getAuthentication().getPrincipal();

        UUID currentUserId = userDetails.getId();
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Event not found"));

        boolean isParticipating = eventParticipantRepository
                .findByEventIdAndUserId(eventId, currentUserId)
                .isPresent();

        return EventResponse.fromEvent(event, isParticipating);
    }

    @Transactional
    public EventResponse joinEvent(UUID eventId) {
        CustomUserDetails userDetails = (CustomUserDetails) SecurityContextHolder.getContext()
                .getAuthentication().getPrincipal();

        User user = userRepository.findById(userDetails.getId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Event not found"));

        // Check if already participating
        if (eventParticipantRepository.findByEventIdAndUserId(eventId, user.getId()).isPresent()) {
            throw new RuntimeException("Already joined this event");
        }

        // Check if event is full
        if (event.getMaxParticipants() != null &&
            event.getCurrentParticipants() >= event.getMaxParticipants()) {
            throw new RuntimeException("Event is full");
        }

        // Add participant
        EventParticipant participant = EventParticipant.builder()
                .event(event)
                .user(user)
                .status("going")
                .build();

        eventParticipantRepository.save(participant);

        // Increment current participants
        event.setCurrentParticipants(event.getCurrentParticipants() + 1);
        event = eventRepository.save(event);

        return EventResponse.fromEvent(event, true);
    }

    @Transactional
    public EventResponse leaveEvent(UUID eventId) {
        CustomUserDetails userDetails = (CustomUserDetails) SecurityContextHolder.getContext()
                .getAuthentication().getPrincipal();

        UUID currentUserId = userDetails.getId();
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Event not found"));

        // Find and delete the participation record
        EventParticipant participant = eventParticipantRepository
                .findByEventIdAndUserId(eventId, currentUserId)
                .orElseThrow(() -> new RuntimeException("Not participating in this event"));

        eventParticipantRepository.delete(participant);

        // Decrement current participants
        if (event.getCurrentParticipants() > 0) {
            event.setCurrentParticipants(event.getCurrentParticipants() - 1);
        }
        event = eventRepository.save(event);

        return EventResponse.fromEvent(event, false);
    }
}
