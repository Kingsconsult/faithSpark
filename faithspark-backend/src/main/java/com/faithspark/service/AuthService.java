package com.faithspark.service;

import com.faithspark.dto.request.LoginRequest;
import com.faithspark.dto.request.RegisterRequest;
import com.faithspark.dto.response.AuthResponse;
import com.faithspark.dto.response.UserResponse;
import com.faithspark.exception.EmailAlreadyExistsException;
import com.faithspark.exception.InvalidCredentialsException;
import com.faithspark.model.User;
import com.faithspark.repository.UserRepository;
import com.faithspark.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final AuthenticationManager authenticationManager;

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        // Check if email already exists
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new EmailAlreadyExistsException("Email is already registered");
        }

        // Create new user
        User user = User.builder()
                .email(request.getEmail())
                .passwordHash(passwordEncoder.encode(request.getPassword()))
                .firstName(request.getFirstName())
                .age(request.getAge())
                .gender(request.getGender())
                .locationCity(request.getLocationCity())
                .locationState(request.getLocationState())
                .locationCountry("USA")
                .isEmailVerified(false)
                .isFaceVerified(false)
                .isActive(true)
                .isBanned(false)
                .build();

        // Save user
        user = userRepository.save(user);

        // Generate JWT token
        String token = jwtUtil.generateToken(user.getId(), user.getEmail());

        // Return response
        return AuthResponse.builder()
                .accessToken(token)
                .tokenType("Bearer")
                .user(UserResponse.fromUser(user))
                .build();
    }

    @Transactional
    public AuthResponse login(LoginRequest request) {
        try {
            // Authenticate user
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            request.getEmail(),
                            request.getPassword()
                    )
            );

            SecurityContextHolder.getContext().setAuthentication(authentication);

            // Generate JWT token
            String token = jwtUtil.generateToken(authentication);

            // Get user details
            User user = userRepository.findByEmail(request.getEmail())
                    .orElseThrow(() -> new InvalidCredentialsException("User not found"));

            // Update last active timestamp
            user.updateLastActive();
            userRepository.save(user);

            // Return response
            return AuthResponse.builder()
                    .accessToken(token)
                    .tokenType("Bearer")
                    .user(UserResponse.fromUser(user))
                    .build();

        } catch (BadCredentialsException e) {
            throw new InvalidCredentialsException("Invalid email or password");
        }
    }
}
