package com.faithspark.model;

import jakarta.persistence.*;
import lombok.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "user_preferences")
@EntityListeners(AuditingEntityListener.class)
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserPreference {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @OneToOne
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    // Personal Values (stored as JSON array)
    @Column(columnDefinition = "jsonb", nullable = false)
    @Builder.Default
    private String values = "[]"; // Examples: ["faith", "service", "family", "growth"]

    // Matching Preferences
    @Column
    @Builder.Default
    private Integer preferredAgeMin = 18;

    @Column
    @Builder.Default
    private Integer preferredAgeMax = 35;

    @Column(length = 20)
    private String preferredGender;

    @Column
    @Builder.Default
    private Integer maxDistanceKm = 50;

    // Filters
    @Builder.Default
    @Column(nullable = false)
    private Boolean mustBeFaceVerified = false;

    @Column(columnDefinition = "jsonb")
    private String preferredChurchInvolvement; // Array of strings

    // Timestamps
    @CreatedDate
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @LastModifiedDate
    @Column(nullable = false)
    private LocalDateTime updatedAt;
}
