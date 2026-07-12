package com.springsecurityjwt.service.Impl;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import com.springsecurityjwt.dto.JwtResponse;
import com.springsecurityjwt.service.JwtService;
import com.springsecurityjwt.service.RefreshTokenService;
import com.springsecurityjwt.config.CustomUserDetailsService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class RefreshTokenServiceImpl implements RefreshTokenService {

    private final JwtService jwtService;
    private final CustomUserDetailsService customUserDetailsService;

    @Override
    public JwtResponse refreshToken(String refreshToken) {

        if (refreshToken == null || refreshToken.isBlank()){
            throw new RuntimeException("Refresh Token is missing");
        }

        String username = jwtService.extractUsername(refreshToken);

        UserDetails userDetails = customUserDetailsService.loadUserByUsername(username);

        if (!jwtService.isTokenValid(refreshToken, userDetails)){
            throw new RuntimeException("Invalid Refresh Token.");
        }

        String newAccessToken =
                jwtService.generateAccessToken(userDetails);

        String role = userDetails.getAuthorities()
                .stream()
                .findFirst()
                .map(GrantedAuthority::getAuthority)
                .orElse(null); 

        return new JwtResponse(newAccessToken, role);
    }

}
