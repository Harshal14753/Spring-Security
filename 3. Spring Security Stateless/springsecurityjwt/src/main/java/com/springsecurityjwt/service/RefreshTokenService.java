package com.springsecurityjwt.service;

import com.springsecurityjwt.dto.JwtResponse;

public interface RefreshTokenService {

    public JwtResponse refreshToken(String refreshToken);

}
