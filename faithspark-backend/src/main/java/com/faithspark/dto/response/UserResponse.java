package com.faithspark.dto.response;

import com.faithspark.model.User;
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
public class UserResponse {

    private UUID id;
    private String email;
    private String firstName;
    private Integer age;
    private String gender;
    private String locationCity;
    private String locationState;
    private String locationCountry;
    private String denomination;
    private String churchInvolvement;
    private String faithBio;
    private String bio;
    private String profileImageUrl;
    private String relationshipIntention;
    private String idealFirstDate;
    private Boolean isEmailVerified;
    private Boolean isFaceVerified;
    private Boolean isActive;
    private LocalDateTime lastActiveAt;
    private LocalDateTime createdAt;

    public static UserResponse fromUser(User user) {
        return UserResponse.builder()
                .id(user.getId())
                .email(user.getEmail())
                .firstName(user.getFirstName())
                .age(user.getAge())
                .gender(user.getGender())
                .locationCity(user.getLocationCity())
                .locationState(user.getLocationState())
                .locationCountry(user.getLocationCountry())
                .denomination(user.getDenomination())
                .churchInvolvement(user.getChurchInvolvement())
                .faithBio(user.getFaithBio())
                .bio(user.getBio())
                .profileImageUrl(user.getProfileImageUrl())
                .relationshipIntention(user.getRelationshipIntention())
                .idealFirstDate(user.getIdealFirstDate())
                .isEmailVerified(user.getIsEmailVerified())
                .isFaceVerified(user.getIsFaceVerified())
                .isActive(user.getIsActive())
                .lastActiveAt(user.getLastActiveAt())
                .createdAt(user.getCreatedAt())
                .build();
    }
}
