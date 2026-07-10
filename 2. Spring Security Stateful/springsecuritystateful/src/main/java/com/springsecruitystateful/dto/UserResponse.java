package com.springsecruitystateful.dto;

import com.springsecruitystateful.entity.Role;

import lombok.Data;

@Data
public class UserResponse {

    private int id;

    private String name;

    private String email;

    private Role role;
}
