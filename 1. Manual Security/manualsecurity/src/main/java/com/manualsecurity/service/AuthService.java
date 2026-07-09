package com.manualsecurity.service;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.manualsecurity.entiry.Role;
import com.manualsecurity.entiry.User;
import com.manualsecurity.repo.AuthRepo;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final AuthRepo authRepo;
    private final BCryptPasswordEncoder passwordEncoder;

    public User login(String email, String password) {

        User user = authRepo.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found!"));

        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new RuntimeException("Invalid Username and Password!");
        }

        return user;
    }

    public String register(String name, String email, String password) {

        if (authRepo.existsByEmail(email)) {
            throw new RuntimeException("User already registered.");
        }

        User user = new User();

        user.setName(name);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(password));
        user.setRole(Role.USER);

        authRepo.save(user);
        return "User registered successfully.";
    }
}
