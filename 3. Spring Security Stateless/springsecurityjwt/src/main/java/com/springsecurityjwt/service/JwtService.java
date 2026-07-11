package com.springsecurityjwt.service;

import java.util.Date;
import java.util.function.Function;

import org.springframework.security.core.userdetails.UserDetails;

import io.jsonwebtoken.Claims;

public interface JwtService {

    public String generateAccessToken(UserDetails userDetails);

    public String generateRefreshToken(UserDetails userDetails);

    public String extractUsername(String token);

    public <T> T extractClaim(
            String token,
            Function<Claims, T> claimsResolver
    );

    public Claims extractAllClaims(String token);

    public Date extractExpiration(String token);

    public boolean isTokenExpired(String token);

    public boolean isTokenValid(
            String token,
            UserDetails userDetails
    ); 
}
