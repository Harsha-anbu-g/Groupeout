package com.groupeout.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.groupeout.dto.ActivityResponse;
import com.groupeout.dto.CreateActivityRequest;
import com.groupeout.model.User;
import com.groupeout.repository.UserRepository;
import com.groupeout.security.JwtTokenProvider;
import com.groupeout.service.ActivityService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(ActivityController.class)
@Import({ com.groupeout.config.SecurityConfig.class, com.groupeout.security.JwtAuthenticationFilter.class })
class ActivityControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private ActivityService activityService;

    @MockBean
    private JwtTokenProvider jwtTokenProvider;

    @MockBean
    private UserRepository userRepository;

    private CreateActivityRequest validActivityRequest;
    private ActivityResponse activityResponse;
    private User testUser;

    @BeforeEach
    void setUp() {
        testUser = new User();
        testUser.setId(1L);
        testUser.setEmail("test@example.com");
        testUser.setFullName("Test User");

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

        // Mock JWT filter chain so Bearer token auth works
        when(jwtTokenProvider.validateToken("mock-token")).thenReturn(true);
        when(jwtTokenProvider.getEmailFromToken("mock-token")).thenReturn("test@example.com");
        when(userRepository.findByEmail("test@example.com")).thenReturn(Optional.of(testUser));
    }

    @Test
    void createActivity_WithValidData_ShouldReturnActivityResponse() throws Exception {
        when(activityService.createActivity(any(), any(CreateActivityRequest.class)))
                .thenReturn(activityResponse);

        mockMvc.perform(post("/api/activities")
                .header("Authorization", "Bearer mock-token")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(validActivityRequest)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.title").value("Basketball Game"))
                .andExpect(jsonPath("$.sport").value("BASKETBALL"))
                .andExpect(jsonPath("$.city").value("New York"));
    }

    @Test
    void createActivity_WithInvalidData_ShouldReturnBadRequest() throws Exception {
        when(activityService.createActivity(any(), any(CreateActivityRequest.class)))
                .thenThrow(new RuntimeException("Invalid activity data"));

        mockMvc.perform(post("/api/activities")
                .header("Authorization", "Bearer mock-token")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(validActivityRequest)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("Invalid activity data"));
    }

    @Test
    void getActivities_ShouldReturnListOfActivities() throws Exception {
        List<ActivityResponse> activities = Arrays.asList(activityResponse);
        when(activityService.getActivities(any(), any(), any()))
                .thenReturn(activities);

        mockMvc.perform(get("/api/activities")
                .header("Authorization", "Bearer mock-token"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].title").value("Basketball Game"));
    }

    @Test
    void getActivities_WithFilters_ShouldReturnFilteredActivities() throws Exception {
        List<ActivityResponse> activities = Arrays.asList(activityResponse);
        when(activityService.getActivities(eq("BASKETBALL"), eq("New York"), any()))
                .thenReturn(activities);

        mockMvc.perform(get("/api/activities")
                .header("Authorization", "Bearer mock-token")
                .param("sport", "BASKETBALL")
                .param("city", "New York"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].sport").value("BASKETBALL"))
                .andExpect(jsonPath("$[0].city").value("New York"));
    }

    @Test
    void getActivity_WithValidId_ShouldReturnActivity() throws Exception {
        when(activityService.getActivity(eq(1L), any()))
                .thenReturn(activityResponse);

        mockMvc.perform(get("/api/activities/1")
                .header("Authorization", "Bearer mock-token"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1));
    }

    @Test
    void getActivity_WithInvalidId_ShouldReturnNotFound() throws Exception {
        when(activityService.getActivity(eq(999L), any()))
                .thenThrow(new RuntimeException("Activity not found"));

        mockMvc.perform(get("/api/activities/999")
                .header("Authorization", "Bearer mock-token"))
                .andExpect(status().isNotFound());
    }

    @Test
    void joinActivity_WithValidId_ShouldReturnUpdatedActivity() throws Exception {
        activityResponse.setCurrentPlayers(2);
        when(activityService.joinActivity(eq(1L), any()))
                .thenReturn(activityResponse);

        mockMvc.perform(post("/api/activities/1/join")
                .header("Authorization", "Bearer mock-token"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.currentPlayers").value(2));
    }

    @Test
    void joinActivity_WhenFull_ShouldReturnBadRequest() throws Exception {
        when(activityService.joinActivity(eq(1L), any()))
                .thenThrow(new RuntimeException("Activity is full"));

        mockMvc.perform(post("/api/activities/1/join")
                .header("Authorization", "Bearer mock-token"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("Activity is full"));
    }

    @Test
    void leaveActivity_WithValidId_ShouldReturnUpdatedActivity() throws Exception {
        activityResponse.setCurrentPlayers(0);
        when(activityService.leaveActivity(eq(1L), any()))
                .thenReturn(activityResponse);

        mockMvc.perform(post("/api/activities/1/leave")
                .header("Authorization", "Bearer mock-token"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.currentPlayers").value(0));
    }

    @Test
    void getMyActivities_ShouldReturnUserActivities() throws Exception {
        List<ActivityResponse> activities = Arrays.asList(activityResponse);
        when(activityService.getMyActivities(any()))
                .thenReturn(activities);

        mockMvc.perform(get("/api/activities/my")
                .header("Authorization", "Bearer mock-token"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].title").value("Basketball Game"));
    }

    @Test
    void createActivity_WithoutAuthentication_ShouldReturnForbidden() throws Exception {
        mockMvc.perform(post("/api/activities")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(validActivityRequest)))
                .andExpect(status().isForbidden());
    }
}
