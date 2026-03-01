package com.groupeout.service;

import com.groupeout.dto.*;
import com.groupeout.model.Sport;
import com.groupeout.model.User;
import com.groupeout.repository.UserRepository;
import com.groupeout.security.JwtTokenProvider;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder,
            JwtTokenProvider jwtTokenProvider) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtTokenProvider = jwtTokenProvider;
    }

    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already registered");
        }

        User user = new User(request.getFullName(), request.getEmail(),
                passwordEncoder.encode(request.getPassword()));
        user.setCity(request.getCity());
        user.setArea(request.getArea());
        user.setBio(request.getBio());

        if (request.getInterests() != null) {
            Set<Sport> sports = request.getInterests().stream()
                    .map(s -> Sport.valueOf(s.toUpperCase()))
                    .collect(Collectors.toSet());
            user.setInterests(sports);
        }

        user = userRepository.save(user);
        String token = jwtTokenProvider.generateToken(user.getEmail());
        boolean profileComplete = user.getCity() != null && !user.getInterests().isEmpty();

        return new AuthResponse(token, user.getEmail(), user.getFullName(), user.getId(), profileComplete);
    }

    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        String token = jwtTokenProvider.generateToken(user.getEmail());
        boolean profileComplete = user.getCity() != null && !user.getInterests().isEmpty();

        return new AuthResponse(token, user.getEmail(), user.getFullName(), user.getId(), profileComplete);
    }

    public UserProfileResponse getProfile(User user) {
        return toProfileResponse(user);
    }

    public UserProfileResponse updateProfile(User user, UpdateProfileRequest request) {
        if (request.getFullName() != null)
            user.setFullName(request.getFullName());
        if (request.getBio() != null)
            user.setBio(request.getBio());
        if (request.getCity() != null)
            user.setCity(request.getCity());
        if (request.getArea() != null)
            user.setArea(request.getArea());
        if (request.getLatitude() != null)
            user.setLatitude(request.getLatitude());
        if (request.getLongitude() != null)
            user.setLongitude(request.getLongitude());

        if (request.getInterests() != null) {
            Set<Sport> sports = request.getInterests().stream()
                    .map(s -> Sport.valueOf(s.toUpperCase()))
                    .collect(Collectors.toSet());
            user.setInterests(sports);
        }

        user = userRepository.save(user);
        return toProfileResponse(user);
    }

    public List<UserProfileResponse> findNearbyUsers(User currentUser) {
        List<User> users;
        if (currentUser.getCity() != null && !currentUser.getInterests().isEmpty()) {
            users = userRepository.findBySharedInterestsAndCity(
                    currentUser.getInterests(), currentUser.getCity(), currentUser.getId());
        } else if (!currentUser.getInterests().isEmpty()) {
            users = userRepository.findBySharedInterests(currentUser.getInterests(), currentUser.getId());
        } else {
            users = userRepository.findAll().stream()
                    .filter(u -> !u.getId().equals(currentUser.getId()))
                    .collect(Collectors.toList());
        }
        return users.stream().distinct().map(this::toProfileResponse).collect(Collectors.toList());
    }

    public UserProfileResponse toProfileResponse(User user) {
        UserProfileResponse response = new UserProfileResponse();
        response.setId(user.getId());
        response.setFullName(user.getFullName());
        response.setEmail(user.getEmail());
        response.setBio(user.getBio());
        response.setCity(user.getCity());
        response.setArea(user.getArea());
        response.setAvatarUrl(user.getAvatarUrl());
        response.setInterests(user.getInterests().stream()
                .map(Enum::name)
                .collect(Collectors.toSet()));
        response.setCreatedAt(user.getCreatedAt() != null ? user.getCreatedAt().toString() : null);
        return response;
    }
}
