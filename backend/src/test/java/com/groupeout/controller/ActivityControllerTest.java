package com.groupeout.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.groupeout.dto.ActivityResponse;
import com.groupeout.dto.CreateActivityRequest;
import com.groupeout.model.User;
import com.groupeout.service.ActivityService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Arrays;
import java.util.List;

import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.when;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class ActivityControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private ActivityService activityService;

    private CreateActivityRequest validActivityRequest;
    private ActivityResponse activityResponse;

    @BeforeEach
    void setUp() {
        validActivityRequest = new CreateActivityRequest();
        validActivityRequest.setTitle("Basketball Game");
        validActivityRequest.setSport("BASKETBALL");
        validActivityRequest.setCity("New York");
        validActivityRequest.setLocation("Central Park");
        validActivityRequest.setDateTime("2026-03-01T14:00:00");
        validActivityRequest.setMaxPlayers(10);

        activityResponse = new ActivityResponse();
        activityResponse.setId(1L);
        activityResponse.setTitle("Basketball Game");
        activityResponse.setSport("BASKETBALL");
        activityResponse.setCity("New York");
        activityResponse.setLocation("Central Park");
        activityResponse.setStatus("OPEN");
        activityResponse.setCurrentPlayers(1);
        activityResponse.setMaxPlayers(10);
    }

    @Test
    @WithMockUser
    void createActivity_WithValidData_ShouldReturnActivityResponse() throws Exception {
        when(activityService.createActivity(any(User.class), any(CreateActivityRequest.class)))
                .thenReturn(activityResponse);

        mockMvc.perform(post("/api/activities")
                .with(user("test@example.com"))
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(validActivityRequest)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.title").value("Basketball Game"))
                .andExpect(jsonPath("$.sport").value("BASKETBALL"))
                .andExpect(jsonPath("$.city").value("New York"));
    }

    @Test
    @WithMockUser
    void createActivity_WithInvalidData_ShouldReturnBadRequest() throws Exception {
        when(activityService.createActivity(any(User.class), any(CreateActivityRequest.class)))
                .thenThrow(new RuntimeException("Invalid activity data"));

        mockMvc.perform(post("/api/activities")
                .with(user("test@example.com"))
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(validActivityRequest)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("Invalid activity data"));
    }

    @Test
    @WithMockUser
    void getActivities_ShouldReturnListOfActivities() throws Exception {
        List<ActivityResponse> activities = Arrays.asList(activityResponse);
        when(activityService.getActivities(anyString(), anyString(), any(User.class)))
                .thenReturn(activities);

        mockMvc.perform(get("/api/activities")
                .with(user("test@example.com")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].title").value("Basketball Game"));
    }

    @Test
    @WithMockUser
    void getActivities_WithFilters_ShouldReturnFilteredActivities() throws Exception {
        List<ActivityResponse> activities = Arrays.asList(activityResponse);
        when(activityService.getActivities(eq("BASKETBALL"), eq("New York"), any(User.class)))
                .thenReturn(activities);

        mockMvc.perform(get("/api/activities")
                .with(user("test@example.com"))
                .param("sport", "BASKETBALL")
                .param("city", "New York"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].sport").value("BASKETBALL"))
                .andExpect(jsonPath("$[0].city").value("New York"));
    }

    @Test
    @WithMockUser
    void getActivity_WithValidId_ShouldReturnActivity() throws Exception {
        when(activityService.getActivity(eq(1L), any(User.class)))
                .thenReturn(activityResponse);

        mockMvc.perform(get("/api/activities/1")
                .with(user("test@example.com")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1));
    }

    @Test
    @WithMockUser
    void getActivity_WithInvalidId_ShouldReturnNotFound() throws Exception {
        when(activityService.getActivity(eq(999L), any(User.class)))
                .thenThrow(new RuntimeException("Activity not found"));

        mockMvc.perform(get("/api/activities/999")
                .with(user("test@example.com")))
                .andExpect(status().isNotFound());
    }

    @Test
    @WithMockUser
    void joinActivity_WithValidId_ShouldReturnUpdatedActivity() throws Exception {
        activityResponse.setCurrentPlayers(2);
        when(activityService.joinActivity(eq(1L), any(User.class)))
                .thenReturn(activityResponse);

        mockMvc.perform(post("/api/activities/1/join")
                .with(user("test@example.com")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.currentPlayers").value(2));
    }

    @Test
    @WithMockUser
    void joinActivity_WhenFull_ShouldReturnBadRequest() throws Exception {
        when(activityService.joinActivity(eq(1L), any(User.class)))
                .thenThrow(new RuntimeException("Activity is full"));

        mockMvc.perform(post("/api/activities/1/join")
                .with(user("test@example.com")))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("Activity is full"));
    }

    @Test
    @WithMockUser
    void leaveActivity_WithValidId_ShouldReturnUpdatedActivity() throws Exception {
        activityResponse.setCurrentPlayers(0);
        when(activityService.leaveActivity(eq(1L), any(User.class)))
                .thenReturn(activityResponse);

        mockMvc.perform(post("/api/activities/1/leave")
                .with(user("test@example.com")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.currentPlayers").value(0));
    }

    @Test
    @WithMockUser
    void getMyActivities_ShouldReturnUserActivities() throws Exception {
        List<ActivityResponse> activities = Arrays.asList(activityResponse);
        when(activityService.getMyActivities(any(User.class)))
                .thenReturn(activities);

        mockMvc.perform(get("/api/activities/my")
                .with(user("test@example.com")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].title").value("Basketball Game"));
    }

    @Test
    void createActivity_WithoutAuthentication_ShouldReturnUnauthorized() throws Exception {
        mockMvc.perform(post("/api/activities")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(validActivityRequest)))
                .andExpect(status().isUnauthorized());
    }
}
