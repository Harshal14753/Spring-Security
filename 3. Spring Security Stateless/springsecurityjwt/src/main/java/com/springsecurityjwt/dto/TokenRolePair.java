package com.springsecurityjwt.dto;

import lombok.Data;

@Data
public class TokenRolePair {

    private String accessToken;

    private String refreshToken;

    private String role;

    public TokenRolePair(String accessToken, String refreshToken, String role){
        this.accessToken = accessToken;
        this.refreshToken = refreshToken;
        this.role = role;
    }
}
