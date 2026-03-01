package com.groupeout.dto;

public class AuthResponse {
    private String token;
    private String email;
    private String fullName;
    private Long userId;
    private boolean profileComplete;

    public AuthResponse() {
    }

    public AuthResponse(String token, String email, String fullName, Long userId, boolean profileComplete) {
        this.token = token;
        this.email = email;
        this.fullName = fullName;
        this.userId = userId;
        this.profileComplete = profileComplete;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public boolean isProfileComplete() {
        return profileComplete;
    }

    public void setProfileComplete(boolean profileComplete) {
        this.profileComplete = profileComplete;
    }
}
