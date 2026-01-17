package com.faithspark.controller;

import com.faithspark.dto.response.ApiResponse;
import com.faithspark.model.User;
import com.faithspark.repository.UserRepository;
import com.faithspark.security.CustomUserDetails;
import com.faithspark.service.ImageUploadService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/upload")
@RequiredArgsConstructor
@CrossOrigin(origins = "*", maxAge = 3600)
public class ImageUploadController {

    private final ImageUploadService imageUploadService;
    private final UserRepository userRepository;

    @PostMapping("/profile-image")
    public ResponseEntity<ApiResponse<Map<String, String>>> uploadProfileImage(
            @RequestParam("file") MultipartFile file
    ) {
        try {
            CustomUserDetails userDetails = (CustomUserDetails) SecurityContextHolder.getContext()
                    .getAuthentication().getPrincipal();

            // Upload image
            String imageUrl = imageUploadService.uploadImage(file);

            // Update user's profile image
            User user = userRepository.findById(userDetails.getId())
                    .orElseThrow(() -> new RuntimeException("User not found"));

            user.setProfileImageUrl(imageUrl);
            userRepository.save(user);

            Map<String, String> response = new HashMap<>();
            response.put("imageUrl", imageUrl);

            return ResponseEntity.ok(ApiResponse.success(response, "Profile image uploaded successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage(), null));
        }
    }
}
