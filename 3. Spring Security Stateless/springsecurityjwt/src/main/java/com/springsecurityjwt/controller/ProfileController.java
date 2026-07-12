package com.springsecurityjwt.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.springsecurityjwt.dto.UserResponse;
import com.springsecurityjwt.service.AuthService;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@CrossOrigin("http://localhost:5173")
@RequestMapping("/api/profile")
public class ProfileController {

    private final AuthService authService;

    @GetMapping
    public ResponseEntity<UserResponse> profile(){
        return ResponseEntity.ok(
                authService.profile()
        );
    }
}
