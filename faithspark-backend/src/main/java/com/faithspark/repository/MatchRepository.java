package com.faithspark.repository;

import com.faithspark.model.Match;
import com.faithspark.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface MatchRepository extends JpaRepository<Match, UUID> {

    @Query("SELECT m FROM Match m WHERE ((m.user1.id = :userId OR m.user2.id = :userId) AND m.status = 'matched') ORDER BY m.matchedAt DESC")
    List<Match> findUserMatches(UUID userId);

    @Query("SELECT m FROM Match m WHERE ((m.user1.id = :user1Id AND m.user2.id = :user2Id) OR (m.user1.id = :user2Id AND m.user2.id = :user1Id))")
    Optional<Match> findMatchBetweenUsers(UUID user1Id, UUID user2Id);

    @Query("SELECT CASE WHEN COUNT(m) > 0 THEN true ELSE false END FROM Match m WHERE ((m.user1.id = :user1Id AND m.user2.id = :user2Id) OR (m.user1.id = :user2Id AND m.user2.id = :user1Id)) AND m.status = 'matched'")
    boolean areUsersMatched(UUID user1Id, UUID user2Id);
}
