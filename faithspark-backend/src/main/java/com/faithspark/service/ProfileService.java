package com.faithspark.service;

import com.faithspark.dto.request.UpdateProfileRequest;
import com.faithspark.dto.response.UserProfileResponse;
import com.faithspark.dto.response.UserResponse;
import com.faithspark.model.User;
import com.faithspark.repository.UserRepository;
import com.faithspark.security.CustomUserDetails;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ProfileService {

    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public UserResponse getCurrentProfile() {
        CustomUserDetails userDetails = (CustomUserDetails) SecurityContextHolder.getContext()
                .getAuthentication().getPrincipal();

        User user = userRepository.findById(userDetails.getId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        return UserResponse.fromUser(user);
    }

    @Transactional(readOnly = true)
    public UserProfileResponse getUserProfile(UUID userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return UserProfileResponse.fromUser(user);
    }

    @Transactional
    public UserResponse updateProfile(UpdateProfileRequest request) {
        CustomUserDetails userDetails = (CustomUserDetails) SecurityContextHolder.getContext()
                .getAuthentication().getPrincipal();

        User user = userRepository.findById(userDetails.getId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Update fields if provided
        if (request.getFirstName() != null) {
            user.setFirstName(request.getFirstName());
        }
        if (request.getAge() != null) {
            user.setAge(request.getAge());
        }
        if (request.getLocationCity() != null) {
            user.setLocationCity(request.getLocationCity());
        }
        if (request.getLocationState() != null) {
            user.setLocationState(request.getLocationState());
        }
        if (request.getDenomination() != null) {
            user.setDenomination(request.getDenomination());
        }
        if (request.getChurchInvolvement() != null) {
            user.setChurchInvolvement(request.getChurchInvolvement());
        }
        if (request.getFaithBio() != null) {
            user.setFaithBio(request.getFaithBio());
        }
        if (request.getBio() != null) {
            user.setBio(request.getBio());
        }
        if (request.getRelationshipIntention() != null) {
            user.setRelationshipIntention(request.getRelationshipIntention());
        }
        if (request.getIdealFirstDate() != null) {
            user.setIdealFirstDate(request.getIdealFirstDate());
        }

        user = userRepository.save(user);
        return UserResponse.fromUser(user);
    }
}
