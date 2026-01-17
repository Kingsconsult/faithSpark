package com.faithspark.service;

import com.faithspark.dto.response.PotentialMatchResponse;
import com.faithspark.model.User;
import com.faithspark.repository.MatchRepository;
import com.faithspark.repository.UserRepository;
import com.faithspark.security.CustomUserDetails;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MatchService {

    private final UserRepository userRepository;
    private final MatchRepository matchRepository;

    @Transactional(readOnly = true)
    public List<PotentialMatchResponse> getPotentialMatches(int limit) {
        // Get current authenticated user
        CustomUserDetails userDetails = (CustomUserDetails) SecurityContextHolder.getContext()
                .getAuthentication().getPrincipal();

        User currentUser = userRepository.findById(userDetails.getId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        // For now, get users with relaxed filtering for testing
        // In production, this would use complex matching algorithm with stricter filters
        List<User> potentialMatches = userRepository.findAll().stream()
                .filter(user -> !user.getId().equals(currentUser.getId())) // Exclude self
                .filter(user -> user.getIsActive() != null ? user.getIsActive() : true) // Only active users (null treated as active for testing)
                .filter(user -> user.getIsBanned() != null ? !user.getIsBanned() : true) // Not banned (null treated as not banned)
                // Removed email verification requirement for testing
                // .filter(user -> user.getIsEmailVerified()) // Email verified
                // Gender filter temporarily disabled for testing
                // .filter(user -> {
                //     // Simple gender filtering based on preference
                //     if (currentUser.getGender() != null && user.getGender() != null) {
                //         return !currentUser.getGender().equals(user.getGender());
                //     }
                //     return true;
                // })
                .limit(limit)
                .collect(Collectors.toList());

        // Convert to response DTOs with mock compatibility scores
        return potentialMatches.stream()
                .map(user -> {
                    int distance = calculateDistance(currentUser, user);
                    int compatibility = calculateCompatibilityScore(currentUser, user);
                    return PotentialMatchResponse.fromUser(user, distance, compatibility);
                })
                .collect(Collectors.toList());
    }

    private int calculateDistance(User user1, User user2) {
        // Mock distance calculation
        // In production, use actual geolocation calculation
        return (int) (Math.random() * 50) + 1; // Random 1-50 km
    }

    private int calculateCompatibilityScore(User currentUser, User otherUser) {
        int score = 50; // Base score

        // Same denomination bonus
        if (currentUser.getDenomination() != null &&
            currentUser.getDenomination().equals(otherUser.getDenomination())) {
            score += 20;
        }

        // Same church involvement level bonus
        if (currentUser.getChurchInvolvement() != null &&
            currentUser.getChurchInvolvement().equals(otherUser.getChurchInvolvement())) {
            score += 15;
        }

        // Same relationship intention bonus
        if (currentUser.getRelationshipIntention() != null &&
            currentUser.getRelationshipIntention().equals(otherUser.getRelationshipIntention())) {
            score += 15;
        }

        // Cap at 100
        return Math.min(score, 100);
    }

    @Transactional
    public boolean likeUser(UUID targetUserId) {
        CustomUserDetails userDetails = (CustomUserDetails) SecurityContextHolder.getContext()
                .getAuthentication().getPrincipal();

        UUID currentUserId = userDetails.getId();

        // Can't like yourself
        if (currentUserId.equals(targetUserId)) {
            throw new RuntimeException("Cannot like yourself");
        }

        User currentUser = userRepository.findById(currentUserId)
                .orElseThrow(() -> new RuntimeException("Current user not found"));
        User targetUser = userRepository.findById(targetUserId)
                .orElseThrow(() -> new RuntimeException("Target user not found"));

        // Check if match already exists
        Optional<com.faithspark.model.Match> existingMatch = matchRepository.findMatchBetweenUsers(currentUserId, targetUserId);

        if (existingMatch.isPresent()) {
            // Update existing match
            com.faithspark.model.Match match = existingMatch.get();

            // Determine which user is liking
            if (match.getUser1().getId().equals(currentUserId)) {
                match.setUser1Liked(true);
            } else {
                match.setUser2Liked(true);
            }

            // Check for mutual match
            if (match.isMutualMatch()) {
                match.setStatus("matched");
                match.setMatchedAt(java.time.LocalDateTime.now());
                matchRepository.save(match);
                return true; // It's a match!
            }

            matchRepository.save(match);
            return false;
        } else {
            // Create new match record
            com.faithspark.model.Match newMatch = com.faithspark.model.Match.builder()
                    .user1(currentUser)
                    .user2(targetUser)
                    .user1Liked(true)
                    .user2Liked(false)
                    .compatibilityScore(calculateCompatibilityScore(currentUser, targetUser))
                    .status("pending")
                    .build();

            matchRepository.save(newMatch);
            return false;
        }
    }

    @Transactional
    public void passUser(UUID targetUserId) {
        CustomUserDetails userDetails = (CustomUserDetails) SecurityContextHolder.getContext()
                .getAuthentication().getPrincipal();

        UUID currentUserId = userDetails.getId();

        // Check if match exists - if they liked us first, mark as passed
        Optional<com.faithspark.model.Match> existingMatch = matchRepository.findMatchBetweenUsers(currentUserId, targetUserId);

        if (existingMatch.isPresent()) {
            com.faithspark.model.Match match = existingMatch.get();

            // Mark as passed/unmatched if they liked us
            if ((match.getUser2().getId().equals(currentUserId) && match.getUser1Liked()) ||
                (match.getUser1().getId().equals(currentUserId) && match.getUser2Liked())) {
                match.setStatus("unmatched");
                matchRepository.save(match);
            }
        }
        // If no existing match, we just do nothing (implicit pass)
    }

    @Transactional(readOnly = true)
    public List<PotentialMatchResponse> getMatches() {
        CustomUserDetails userDetails = (CustomUserDetails) SecurityContextHolder.getContext()
                .getAuthentication().getPrincipal();

        UUID currentUserId = userDetails.getId();

        // Get all matches for current user
        List<com.faithspark.model.Match> matches = matchRepository.findUserMatches(currentUserId);

        // Convert to PotentialMatchResponse
        return matches.stream()
                .map(match -> {
                    // Determine the matched user
                    User matchedUser = match.getUser1().getId().equals(currentUserId)
                            ? match.getUser2()
                            : match.getUser1();

                    User currentUser = match.getUser1().getId().equals(currentUserId)
                            ? match.getUser1()
                            : match.getUser2();

                    int distance = calculateDistance(currentUser, matchedUser);
                    int compatibility = match.getCompatibilityScore() != null
                            ? match.getCompatibilityScore()
                            : calculateCompatibilityScore(currentUser, matchedUser);

                    return PotentialMatchResponse.fromUser(matchedUser, distance, compatibility);
                })
                .collect(Collectors.toList());
    }
}
