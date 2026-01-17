package com.faithspark.repository;

import com.faithspark.model.Event;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import org.springframework.data.repository.query.Param;


import java.time.LocalDateTime;
import java.util.UUID;

@Repository
public interface EventRepository extends JpaRepository<Event, UUID> {

    Page<Event> findByEventTypeAndStatus(String eventType, String status, Pageable pageable);


@Query("""
    SELECT e FROM Event e
    WHERE e.status = 'active'
      AND e.startTime > :now
    ORDER BY e.startTime ASC
""")
Page<Event> findUpcomingEvents(@Param("now") LocalDateTime now, Pageable pageable);

    @Query("SELECT e FROM Event e WHERE e.status = 'active' AND e.eventType = :eventType AND e.startTime > :now ORDER BY e.startTime ASC")
    Page<Event> findUpcomingEventsByType(String eventType, LocalDateTime now, Pageable pageable);
}
