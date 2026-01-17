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
public class UserProfileResponse {

    private UUID id;
    private String firstName;
    private Integer age;
    private String gender;
    private String bio;
    private String faithBio;
    private String denomination;
    private String churchInvolvement;
    private String relationshipIntention;
    private String idealFirstDate;
    private String locationCity;
    private String locationState;
    private String locationCountry;
    private String profileImageUrl;
    private String additionalImages;
    private Boolean isEmailVerified;
    private Boolean isFaceVerified;
    private LocalDateTime lastActiveAt;

    public static UserProfileResponse fromUser(User user) {
        return UserProfileResponse.builder()
                .id(user.getId())
                .firstName(user.getFirstName())
                .age(user.getAge())
                .gender(user.getGender())
                .bio(user.getBio())
                .faithBio(user.getFaithBio())
                .denomination(user.getDenomination())
                .churchInvolvement(user.getChurchInvolvement())
                .relationshipIntention(user.getRelationshipIntention())
                .idealFirstDate(user.getIdealFirstDate())
                .locationCity(user.getLocationCity())
                .locationState(user.getLocationState())
                .locationCountry(user.getLocationCountry())
                .profileImageUrl(user.getProfileImageUrl())
                .additionalImages(user.getAdditionalImages())
                .isEmailVerified(user.getIsEmailVerified())
                .isFaceVerified(user.getIsFaceVerified())
                .lastActiveAt(user.getLastActiveAt())
                .build();
    }
}
