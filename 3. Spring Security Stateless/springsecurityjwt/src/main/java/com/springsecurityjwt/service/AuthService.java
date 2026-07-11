package com.springsecurityjwt.service;

import com.springsecurityjwt.dto.AuthRequest;
import com.springsecurityjwt.dto.JwtResponse;

public interface AuthService {

    public void register(AuthRequest request);

    public JwtResponse login(AuthRequest request);
}
