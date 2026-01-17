package com.faithspark.dto.response;

import com.faithspark.model.User;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PotentialMatchResponse {

    private UUID id;
    private String firstName;
    private Integer age;
    private String gender;
    private String locationCity;
    private String locationState;
    private String denomination;
    private String churchInvolvement;
    private String faithBio;
    private String bio;
    private String profileImageUrl;
    private List<String> additionalImages;
    private String relationshipIntention;
    private String idealFirstDate;
    private List<String> interests;
    private List<String> values;
    private Integer distanceKm;
    private Integer compatibilityScore;

    public static PotentialMatchResponse fromUser(User user, Integer distanceKm, Integer compatibilityScore) {
        return PotentialMatchResponse.builder()
                .id(user.getId())
                .firstName(user.getFirstName())
                .age(user.getAge())
                .gender(user.getGender())
                .locationCity(user.getLocationCity())
                .locationState(user.getLocationState())
                .denomination(user.getDenomination())
                .churchInvolvement(user.getChurchInvolvement())
                .faithBio(user.getFaithBio())
                .bio(user.getBio())
                .profileImageUrl(user.getProfileImageUrl())
                .relationshipIntention(user.getRelationshipIntention())
                .idealFirstDate(user.getIdealFirstDate())
                .distanceKm(distanceKm)
                .compatibilityScore(compatibilityScore)
                .build();
    }
}
