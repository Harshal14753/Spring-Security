package com.springsecurityjwt.dto;

import lombok.Data;

@Data
public class JwtResponse {

    private String accessToken;

    private String refreshToken;

    private String tokenType = "Bearer";

    private String role;

    public JwtResponse(
            String accessToken,
            String role
    ) {
        this.accessToken = accessToken;
        this.role = role;
    }
}
