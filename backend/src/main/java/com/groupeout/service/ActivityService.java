package com.groupeout.service;

import com.groupeout.dto.ActivityResponse;
import com.groupeout.dto.CreateActivityRequest;
import com.groupeout.model.Activity;
import com.groupeout.model.ActivityStatus;
import com.groupeout.model.Sport;
import com.groupeout.model.User;
import com.groupeout.repository.ActivityRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ActivityService {

    private final ActivityRepository activityRepository;
    private final UserService userService;

    public ActivityService(ActivityRepository activityRepository, UserService userService) {
        this.activityRepository = activityRepository;
        this.userService = userService;
    }

    public ActivityResponse createActivity(User creator, CreateActivityRequest request) {
        Activity activity = new Activity();
        activity.setTitle(request.getTitle());
        activity.setDescription(request.getDescription());
        activity.setSport(Sport.valueOf(request.getSport().toUpperCase()));
        activity.setLocation(request.getLocation());
        activity.setCity(request.getCity());
        activity.setDateTime(LocalDateTime.parse(request.getDateTime()));
        activity.setMaxPlayers(request.getMaxPlayers());
        activity.setCreator(creator);
        activity.setStatus(ActivityStatus.OPEN);
        activity.getParticipants().add(creator);

        activity = activityRepository.save(activity);
        return toResponse(activity, creator);
    }

    public List<ActivityResponse> getActivities(String sport, String city, User currentUser) {
        List<Activity> activities;

        if (sport != null && city != null) {
            activities = activityRepository.findBySportAndCityAndStatus(
                    Sport.valueOf(sport.toUpperCase()), city, ActivityStatus.OPEN);
        } else if (sport != null) {
            activities = activityRepository.findBySportAndStatusOrderByDateTimeAsc(
                    Sport.valueOf(sport.toUpperCase()), ActivityStatus.OPEN);
        } else if (city != null) {
            activities = activityRepository.findByCityAndStatus(city, ActivityStatus.OPEN);
        } else {
            activities = activityRepository.findByStatusOrderByDateTimeAsc(ActivityStatus.OPEN);
        }

        return activities.stream()
                .map(a -> toResponse(a, currentUser))
                .collect(Collectors.toList());
    }

    public ActivityResponse getActivity(Long id, User currentUser) {
        Activity activity = activityRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Activity not found"));
        return toResponse(activity, currentUser);
    }

    public ActivityResponse joinActivity(Long id, User user) {
        Activity activity = activityRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Activity not found"));

        if (activity.getStatus() != ActivityStatus.OPEN) {
            throw new RuntimeException("Activity is no longer open");
        }

        if (activity.getParticipants().stream().anyMatch(p -> p.getId().equals(user.getId()))) {
            throw new RuntimeException("Already joined this activity");
        }

        if (activity.getCurrentPlayers() >= activity.getMaxPlayers()) {
            throw new RuntimeException("Activity is full");
        }

        activity.getParticipants().add(user);

        if (activity.getCurrentPlayers() >= activity.getMaxPlayers()) {
            activity.setStatus(ActivityStatus.FULL);
        }

        activity = activityRepository.save(activity);
        return toResponse(activity, user);
    }

    public ActivityResponse leaveActivity(Long id, User user) {
        Activity activity = activityRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Activity not found"));

        if (activity.getCreator().getId().equals(user.getId())) {
            throw new RuntimeException("Creator cannot leave the activity");
        }

        activity.getParticipants().removeIf(p -> p.getId().equals(user.getId()));

        if (activity.getStatus() == ActivityStatus.FULL) {
            activity.setStatus(ActivityStatus.OPEN);
        }

        activity = activityRepository.save(activity);
        return toResponse(activity, user);
    }

    public List<ActivityResponse> getMyActivities(User user) {
        List<Activity> activities = activityRepository.findByParticipantId(user.getId());
        return activities.stream().map(a -> toResponse(a, user)).collect(Collectors.toList());
    }

    private ActivityResponse toResponse(Activity activity, User currentUser) {
        ActivityResponse response = new ActivityResponse();
        response.setId(activity.getId());
        response.setTitle(activity.getTitle());
        response.setDescription(activity.getDescription());
        response.setSport(activity.getSport().name());
        response.setLocation(activity.getLocation());
        response.setCity(activity.getCity());
        response.setDateTime(activity.getDateTime().toString());
        response.setMaxPlayers(activity.getMaxPlayers());
        response.setCurrentPlayers(activity.getCurrentPlayers());
        response.setStatus(activity.getStatus().name());
        response.setCreator(userService.toProfileResponse(activity.getCreator()));
        response.setParticipants(activity.getParticipants().stream()
                .map(userService::toProfileResponse)
                .collect(Collectors.toList()));
        response.setCreatedAt(activity.getCreatedAt() != null ? activity.getCreatedAt().toString() : null);
        response.setJoined(currentUser != null &&
                activity.getParticipants().stream().anyMatch(p -> p.getId().equals(currentUser.getId())));
        return response;
    }
}
