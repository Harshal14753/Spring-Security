package com.springsecruitystateful.dto;

import com.springsecruitystateful.entity.Role;

import lombok.Data;

@Data
public class UserRequest {

    private String name;
    
    private String email;

    private String password;

    private String confirmPassword;

    private Role role;
}
