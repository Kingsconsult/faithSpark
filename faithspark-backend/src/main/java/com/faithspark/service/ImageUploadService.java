package com.faithspark.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.Arrays;
import java.util.List;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class ImageUploadService {

    @Value("${app.upload.dir:uploads}")
    private String uploadDir;

    private static final List<String> ALLOWED_EXTENSIONS = Arrays.asList("jpg", "jpeg", "png", "gif", "webp");
    private static final long MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

    public String uploadImage(MultipartFile file) throws IOException {
        log.info("Starting image upload process...");
        log.info("Upload directory configured as: {}", uploadDir);

        // Validate file
        if (file.isEmpty()) {
            log.error("Upload failed: File is empty");
            throw new RuntimeException("Cannot upload empty file");
        }

        // Validate file size
        if (file.getSize() > MAX_FILE_SIZE) {
            log.error("Upload failed: File size {} exceeds maximum limit of 5MB", file.getSize());
            throw new RuntimeException("File size exceeds maximum limit of 5MB");
        }

        // Validate file type
        String originalFilename = file.getOriginalFilename();
        if (originalFilename == null) {
            log.error("Upload failed: Invalid file name");
            throw new RuntimeException("Invalid file name");
        }

        String extension = getFileExtension(originalFilename).toLowerCase();
        if (!ALLOWED_EXTENSIONS.contains(extension)) {
            log.error("Upload failed: Invalid file type {}", extension);
            throw new RuntimeException("Invalid file type. Allowed types: " + String.join(", ", ALLOWED_EXTENSIONS));
        }

        // Create upload directory if it doesn't exist
        Path uploadPath = Paths.get(uploadDir).toAbsolutePath();
        log.info("Absolute upload path: {}", uploadPath);

        if (!Files.exists(uploadPath)) {
            log.info("Upload directory doesn't exist, creating: {}", uploadPath);
            Files.createDirectories(uploadPath);
        }

        // Generate unique filename
        String filename = UUID.randomUUID().toString() + "." + extension;
        Path filePath = uploadPath.resolve(filename);
        log.info("Saving file to: {}", filePath);

        // Save file
        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

        log.info("File uploaded successfully: {} (size: {} bytes)", filename, file.getSize());
        log.info("File saved at absolute path: {}", filePath.toAbsolutePath());
        log.info("Returning URL: /uploads/{}", filename);

        // Return URL (for now, just the filename - in production this would be full URL)
        return "/uploads/" + filename;
    }

    private String getFileExtension(String filename) {
        int lastDotIndex = filename.lastIndexOf('.');
        if (lastDotIndex == -1) {
            return "";
        }
        return filename.substring(lastDotIndex + 1);
    }
}
