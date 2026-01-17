package com.faithspark.controller;

import com.faithspark.dto.response.ApiResponse;
import com.faithspark.dto.response.PotentialMatchResponse;
import com.faithspark.service.MatchService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/matches")
@RequiredArgsConstructor
@CrossOrigin(origins = "*", maxAge = 3600)
public class MatchController {

    private final MatchService matchService;

    @GetMapping("/potential")
    public ResponseEntity<ApiResponse<List<PotentialMatchResponse>>> getPotentialMatches(
            @RequestParam(defaultValue = "10") int limit
    ) {
        List<PotentialMatchResponse> matches = matchService.getPotentialMatches(limit);
        return ResponseEntity.ok(ApiResponse.success(matches, "Potential matches retrieved successfully"));
    }

    @PostMapping("/like/{userId}")
    public ResponseEntity<ApiResponse<Map<String, Boolean>>> likeUser(@PathVariable UUID userId) {
        boolean isMatch = matchService.likeUser(userId);
        Map<String, Boolean> response = Map.of("isMatch", isMatch);
        String message = isMatch ? "It's a match!" : "Like sent successfully";
        return ResponseEntity.ok(ApiResponse.success(response, message));
    }

    @PostMapping("/pass/{userId}")
    public ResponseEntity<ApiResponse<Void>> passUser(@PathVariable UUID userId) {
        matchService.passUser(userId);
        return ResponseEntity.ok(ApiResponse.success(null, "Passed successfully"));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<PotentialMatchResponse>>> getMatches() {
        List<PotentialMatchResponse> matches = matchService.getMatches();
        return ResponseEntity.ok(ApiResponse.success(matches, "Matches retrieved successfully"));
    }
}
