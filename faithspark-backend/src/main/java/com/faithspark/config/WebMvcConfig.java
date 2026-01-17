package com.faithspark.config;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.nio.file.Paths;

@Slf4j
@Configuration
public class WebMvcConfig implements WebMvcConfigurer {

    @Value("${app.upload.dir:uploads}")
    private String uploadDir;

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        String uploadPath = Paths.get(uploadDir).toAbsolutePath().toUri().toString();

        log.info("===========================================");
        log.info("Configuring static file serving for uploads");
        log.info("Upload directory: {}", uploadDir);
        log.info("Absolute path: {}", Paths.get(uploadDir).toAbsolutePath());
        log.info("URI path: {}", uploadPath);
        log.info("Serving /uploads/** from: {}", uploadPath);
        log.info("===========================================");

        registry.addResourceHandler("/uploads/**")
                .addResourceLocations(uploadPath);
    }
}
