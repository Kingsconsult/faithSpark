package com.faithspark.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "users")
@EntityListeners(AuditingEntityListener.class)
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(unique = true, nullable = false)
    @Email(message = "Invalid email format")
    @NotBlank(message = "Email is required")
    private String email;

    @Column(nullable = false)
    @NotBlank(message = "Password is required")
    private String passwordHash;

    @Column(nullable = false, length = 100)
    @NotBlank(message = "First name is required")
    private String firstName;

    @Column(nullable = false)
    @Min(value = 18, message = "Must be at least 18 years old")
    @Max(value = 100, message = "Age must be less than 100")
    private Integer age;

    @Column(nullable = false, length = 20)
    @Pattern(regexp = "male|female|other", message = "Gender must be male, female, or other")
    private String gender;

    @Column(length = 100)
    private String locationCity;

    @Column(length = 100)
    private String locationState;

    @Column(length = 100)
    @Builder.Default
    private String locationCountry = "USA";

    @Column(precision = 10, scale = 8)
    private BigDecimal latitude;

    @Column(precision = 11, scale = 8)
    private BigDecimal longitude;

    // Faith Information
    @Column(length = 100)
    private String denomination;

    @Column(length = 50)
    @Pattern(regexp = "active|occasional|exploring",
             message = "Church involvement must be active, occasional, or exploring")
    private String churchInvolvement;

    @Column(columnDefinition = "TEXT")
    private String faithBio;

    // Profile Information
    @Column(columnDefinition = "TEXT")
    private String bio;

    @Column(length = 500)
    private String profileImageUrl;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(columnDefinition = "jsonb")
    private String additionalImages; // Stored as JSON array

    // Relationship Preferences
    @Column(length = 50)
    @Pattern(regexp = "friendship|courtship|serious_relationship",
             message = "Relationship intention must be friendship, courtship, or serious_relationship")
    private String relationshipIntention;

    @Column(length = 100)
    private String idealFirstDate;

    // Verification
    @Builder.Default
    @Column(nullable = false)
    private Boolean isEmailVerified = false;

    @Builder.Default
    @Column(nullable = false)
    private Boolean isFaceVerified = false;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(columnDefinition = "jsonb")
    private String faceVerificationData; // Stored as JSON

    // Account Status
    @Builder.Default
    @Column(nullable = false)
    private Boolean isActive = true;

    @Builder.Default
    @Column(nullable = false)
    private Boolean isBanned = false;

    @Column
    private LocalDateTime lastActiveAt;

    // Timestamps
    @CreatedDate
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @LastModifiedDate
    @Column(nullable = false)
    private LocalDateTime updatedAt;

    // Relationships
    @OneToOne(mappedBy = "user", cascade = CascadeType.ALL, orphanRemoval = true)
    private UserPreference preferences;

    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<UserInterest> interests = new ArrayList<>();

    // Helper methods
    public void updateLastActive() {
        this.lastActiveAt = LocalDateTime.now();
    }
}
