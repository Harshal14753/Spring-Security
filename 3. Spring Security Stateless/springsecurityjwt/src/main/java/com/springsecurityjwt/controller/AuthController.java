package com.springsecurityjwt.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.springsecurityjwt.dto.AuthRequest;
import com.springsecurityjwt.dto.JwtResponse;
import com.springsecurityjwt.dto.TokenRolePair;
import com.springsecurityjwt.service.AuthService;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@CrossOrigin("http://localhost:5173")
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody AuthRequest request) {
        if (!request.getPassword().equals(request.getConfirmPassword())) {
            return ResponseEntity.badRequest().body("Password and Confirm Password munst be same");
        }

        authService.register(request);
        return ResponseEntity.ok("User is created");
    }

    @PostMapping("/login")
    public ResponseEntity<JwtResponse> login(@Valid @RequestBody AuthRequest request, HttpServletResponse httpServletResponse) {

        TokenRolePair response = authService.login(request);

        Cookie cookie = new Cookie(
                "refreshToken",
                response.getRefreshToken()
        );

        cookie.setHttpOnly(true);
        cookie.setSecure(false);   // true in the production (HTTPS)
        cookie.setPath("/");
        cookie.setMaxAge(60 * 60 * 24 * 30);

        httpServletResponse.addCookie(cookie);

        return ResponseEntity.ok(
                new JwtResponse(
                        response.getAccessToken(),
                        response.getRole()
                )
        );
    }

    @PostMapping("/logout")
    public ResponseEntity<String> logout(

            HttpServletResponse response

    ) {

        Cookie cookie =
                new Cookie(
                        "refreshToken",
                        null
                );

        cookie.setHttpOnly(true);

        cookie.setSecure(false);

        cookie.setPath("/");

        cookie.setMaxAge(0);

        response.addCookie(cookie);

        return ResponseEntity.ok(
                "Logout Successfully"
        );

    }
}
