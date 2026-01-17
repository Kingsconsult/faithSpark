package com.faithspark.model;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "matches",
       uniqueConstraints = @UniqueConstraint(columnNames = {"user1_id", "user2_id"}))
@EntityListeners(AuditingEntityListener.class)
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Match {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user1_id", nullable = false)
    private User user1;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user2_id", nullable = false)
    private User user2;

    // Match Status
    @Column(nullable = false, length = 20)
    @Builder.Default
    private String status = "pending"; // pending, matched, unmatched, blocked

    // Who liked whom
    @Builder.Default
    @Column(nullable = false)
    private Boolean user1Liked = false;

    @Builder.Default
    @Column(nullable = false)
    private Boolean user2Liked = false;

    // Compatibility Score
    @Column
    private Integer compatibilityScore;

    // Matching Factors (stored as JSON)
    @JdbcTypeCode(SqlTypes.JSON)
    @Column(columnDefinition = "jsonb")
    private String matchFactors; // {"shared_interests": 5, "faith_alignment": 8}

    // Timestamps
    @Column
    private LocalDateTime matchedAt;

    @CreatedDate
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @LastModifiedDate
    @Column(nullable = false)
    private LocalDateTime updatedAt;

    // Helper method to check if both users liked
    public boolean isMutualMatch() {
        return user1Liked && user2Liked;
    }
}
