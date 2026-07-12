package com.springsecurityjwt.service.Impl;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.springsecurityjwt.config.CustomUserDetails;
import com.springsecurityjwt.dto.AuthRequest;
import com.springsecurityjwt.dto.TokenRolePair;
import com.springsecurityjwt.dto.UserResponse;
import com.springsecurityjwt.entity.Role;
import com.springsecurityjwt.entity.User;
import com.springsecurityjwt.repo.UserRepo;
import com.springsecurityjwt.service.AuthService;
import com.springsecurityjwt.service.JwtService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepo userRepo;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final BCryptPasswordEncoder passwordEncoder;

    @Override
    public void register(AuthRequest request) {

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(Role.USER);

        userRepo.save(user);
    }

    public TokenRolePair login(AuthRequest request) {

        Authentication authentication =
                authenticationManager.authenticate(

                        new UsernamePasswordAuthenticationToken(

                                request.getEmail(),

                                request.getPassword()

                        )

                );

        CustomUserDetails userDetails =
                (CustomUserDetails) authentication.getPrincipal();

        String role = userDetails.getAuthorities()
                .stream()
                .findFirst()
                .map(GrantedAuthority::getAuthority)
                .orElse(null);     
        
        String accessToken =
                jwtService.generateAccessToken(userDetails);

        String refreshToken =
                jwtService.generateRefreshToken(userDetails);

        // refreshTokenService.saveRefreshToken(

        //         userDetails.getUsername(),

        //         refreshToken

        // );

        return new TokenRolePair(
                accessToken,
                refreshToken,
                role
        );

    }

    @Override
    public UserResponse profile() {
        
        Authentication authentication =SecurityContextHolder.getContext().getAuthentication();

        CustomUserDetails customUserDetails = (CustomUserDetails) authentication.getPrincipal();

        String email = customUserDetails.getUsername();
        System.out.println("Email during the profile : " + email);

        User user = customUserDetails.getUser();

        UserResponse response = new UserResponse();
        response.setId(user.getId());
        response.setName(user.getName());
        response.setEmail(user.getEmail());
        response.setRole(user.getRole().name());
        return response;
    }

    
}
