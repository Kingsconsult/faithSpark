package com.faithspark.controller;

import com.faithspark.dto.request.CreateEventRequest;
import com.faithspark.dto.response.ApiResponse;
import com.faithspark.dto.response.EventResponse;
import com.faithspark.service.EventService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/events")
@RequiredArgsConstructor
@CrossOrigin(origins = "*", maxAge = 3600)
public class EventController {

    private final EventService eventService;

    @PostMapping
    public ResponseEntity<ApiResponse<EventResponse>> createEvent(@Valid @RequestBody CreateEventRequest request) {
        EventResponse event = eventService.createEvent(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success(event, "Event created successfully"));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<EventResponse>>> getUpcomingEvents() {
        List<EventResponse> events = eventService.getUpcomingEvents();
        return ResponseEntity.ok(ApiResponse.success(events, "Events retrieved successfully"));
    }

    @GetMapping("/{eventId}")
    public ResponseEntity<ApiResponse<EventResponse>> getEventById(@PathVariable UUID eventId) {
        EventResponse event = eventService.getEventById(eventId);
        return ResponseEntity.ok(ApiResponse.success(event, "Event retrieved successfully"));
    }

    @PostMapping("/{eventId}/join")
    public ResponseEntity<ApiResponse<EventResponse>> joinEvent(@PathVariable UUID eventId) {
        EventResponse event = eventService.joinEvent(eventId);
        return ResponseEntity.ok(ApiResponse.success(event, "Successfully joined event"));
    }

    @PostMapping("/{eventId}/leave")
    public ResponseEntity<ApiResponse<EventResponse>> leaveEvent(@PathVariable UUID eventId) {
        EventResponse event = eventService.leaveEvent(eventId);
        return ResponseEntity.ok(ApiResponse.success(event, "Successfully left event"));
    }
}
