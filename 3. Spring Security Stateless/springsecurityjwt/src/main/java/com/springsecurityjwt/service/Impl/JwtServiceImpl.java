package com.springsecurityjwt.service.Impl;

import java.security.Key;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import com.springsecurityjwt.service.JwtService;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;


@Service
public class JwtServiceImpl implements JwtService{

    @Value("${jwt.secret}")
    private String secretKey;

    @Value("${jwt.access-token.expiration}")
    private long accessTokenExpiration;

    @Value("${jwt.refresh-token.expiration}")
    private long refreshTokenExpiration;

    @Override
    public String generateAccessToken(UserDetails userDetails) {
        Map<String, Object> claims = new HashMap<>();
        
        claims.put("role", userDetails.getAuthorities());

        return createToken(
            claims,
            userDetails.getUsername(),
            accessTokenExpiration
        );
    }

    @Override
    public String generateRefreshToken(UserDetails userDetails) {
        return createToken(
            new HashMap<>(), 
            userDetails.getUsername(), 
            refreshTokenExpiration
        );
    }

    private String createToken(
        Map<String, Object> claims, String username, long expiration
    ){
        return Jwts.builder()
                .setClaims(claims)
                .setSubject(username)
                .setIssuedAt(new Date(System.currentTimeMillis()))
                .setExpiration(
                    new Date(System.currentTimeMillis() + expiration)
                )
                .signWith(
                    getSigningKey(),
                    SignatureAlgorithm.HS256
                )
                .compact();
    }

    private Key getSigningKey() {

        byte[] keyBytes = Decoders.BASE64.decode(secretKey);

        return Keys.hmacShaKeyFor(keyBytes);

    }

    @Override
    public String extractUsername(String token) {
        return extractClaim(
                token,
                Claims::getSubject
        );
    }

    @Override
    public <T> T extractClaim(String token, Function<Claims, T> claimsResolver) {
        Claims claims = extractAllClaims(token);

        return claimsResolver.apply(claims);
    }

    @Override
    public Claims extractAllClaims(String token) {
        return Jwts.parserBuilder()

                .setSigningKey(getSigningKey())

                .build()

                .parseClaimsJws(token)

                .getBody();

    }

    @Override
    public Date extractExpiration(String token) {
         return extractClaim(
                token,
                Claims::getExpiration
        );
    }

    @Override
    public boolean isTokenExpired(String token) {
        return extractExpiration(token)
                .before(new Date());
    }

    @Override
    public boolean isTokenValid(String token, UserDetails userDetails) {
        String username = extractUsername(token);

        return username.equals(userDetails.getUsername()) && !isTokenExpired(token);
    }

}
