package com.groupeout.controller;

import com.groupeout.dto.UpdateProfileRequest;
import com.groupeout.dto.UserProfileResponse;
import com.groupeout.model.User;
import com.groupeout.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/me")
    public ResponseEntity<UserProfileResponse> getProfile(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(userService.getProfile(user));
    }

    @PutMapping("/me")
    public ResponseEntity<UserProfileResponse> updateProfile(@AuthenticationPrincipal User user,
            @RequestBody UpdateProfileRequest request) {
        return ResponseEntity.ok(userService.updateProfile(user, request));
    }

    @GetMapping("/nearby")
    public ResponseEntity<List<UserProfileResponse>> getNearbyUsers(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(userService.findNearbyUsers(user));
    }
}
