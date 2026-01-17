package com.faithspark.repository;

import com.faithspark.model.EventParticipant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface EventParticipantRepository extends JpaRepository<EventParticipant, EventParticipant.EventParticipantId> {

    @Query("SELECT ep FROM EventParticipant ep WHERE ep.event.id = :eventId AND ep.user.id = :userId")
    Optional<EventParticipant> findByEventIdAndUserId(UUID eventId, UUID userId);

    @Query("SELECT ep FROM EventParticipant ep WHERE ep.event.id = :eventId")
    List<EventParticipant> findByEventId(UUID eventId);

    @Query("SELECT ep FROM EventParticipant ep WHERE ep.user.id = :userId")
    List<EventParticipant> findByUserId(UUID userId);

    @Query("SELECT COUNT(ep) FROM EventParticipant ep WHERE ep.event.id = :eventId")
    long countByEventId(UUID eventId);
}
