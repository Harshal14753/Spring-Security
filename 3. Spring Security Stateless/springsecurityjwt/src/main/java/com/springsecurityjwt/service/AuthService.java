package com.springsecurityjwt.service;

import com.springsecurityjwt.dto.AuthRequest;
import com.springsecurityjwt.dto.TokenRolePair;
import com.springsecurityjwt.dto.UserResponse;

public interface AuthService {

    public void register(AuthRequest request);

    public TokenRolePair login(AuthRequest request);

    public UserResponse profile();
}
