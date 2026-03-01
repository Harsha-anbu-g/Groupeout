package com.groupeout.controller;

import com.groupeout.dto.ActivityResponse;
import com.groupeout.dto.CreateActivityRequest;
import com.groupeout.model.User;
import com.groupeout.service.ActivityService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/activities")
public class ActivityController {

    private final ActivityService activityService;

    public ActivityController(ActivityService activityService) {
        this.activityService = activityService;
    }

    @PostMapping
    public ResponseEntity<?> createActivity(@AuthenticationPrincipal User user,
            @Valid @RequestBody CreateActivityRequest request) {
        try {
            ActivityResponse response = activityService.createActivity(user, request);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping
    public ResponseEntity<List<ActivityResponse>> getActivities(
            @AuthenticationPrincipal User user,
            @RequestParam(required = false) String sport,
            @RequestParam(required = false) String city) {
        return ResponseEntity.ok(activityService.getActivities(sport, city, user));
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getActivity(@AuthenticationPrincipal User user, @PathVariable Long id) {
        try {
            return ResponseEntity.ok(activityService.getActivity(id, user));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping("/{id}/join")
    public ResponseEntity<?> joinActivity(@AuthenticationPrincipal User user, @PathVariable Long id) {
        try {
            return ResponseEntity.ok(activityService.joinActivity(id, user));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/{id}/leave")
    public ResponseEntity<?> leaveActivity(@AuthenticationPrincipal User user, @PathVariable Long id) {
        try {
            return ResponseEntity.ok(activityService.leaveActivity(id, user));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/my")
    public ResponseEntity<List<ActivityResponse>> getMyActivities(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(activityService.getMyActivities(user));
    }
}
