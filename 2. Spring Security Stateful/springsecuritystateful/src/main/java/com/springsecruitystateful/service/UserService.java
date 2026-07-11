package com.springsecruitystateful.service;

import java.util.List;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.springsecruitystateful.dto.UserRequest;
import com.springsecruitystateful.entity.Role;
import com.springsecruitystateful.entity.User;
import com.springsecruitystateful.repo.UserRepo;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepo userRepo;
    private final PasswordEncoder passwordEncoder;

    public void register(UserRequest request) {

        if (userRepo.existsByEmail(request.getEmail())) {
            throw new RuntimeException("User already registered.");
        }

        if (request.getPassword() == null || request.getPassword().isBlank()) {
            throw new IllegalArgumentException("Password is required.");
        }

        User user = new User();

        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(Role.USER);

        userRepo.save(user);
    }

    @PreAuthorize("hasRole('ADMIN')")
    public List<User> getAllUsers() {

        return userRepo.findAll();

    }

    public void deleteUser(int id) {

        userRepo.deleteById(id);

    }

}
