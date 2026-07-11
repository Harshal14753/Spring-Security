package com.springsecurityjwt.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;

import com.springsecurityjwt.entity.Role;
import com.springsecurityjwt.entity.User;
import com.springsecurityjwt.repo.UserRepo;

import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class DatabaseSeeder implements CommandLineRunner {

    private final UserRepo userRepo;
    private final BCryptPasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {

        User user = new User();

        user.setName("Admin Harsh");
        user.setEmail("admin@admin.com");
        user.setPassword(passwordEncoder.encode("4321"));
        user.setRole(Role.ADMIN);

        userRepo.save(user);
    }

}
