package com.springsecruitystateful.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.springsecruitystateful.entity.Role;
import com.springsecruitystateful.entity.User;
import com.springsecruitystateful.repo.UserRepo;

import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class DatabaseSeeder implements CommandLineRunner {

    private final UserRepo userRepo;

    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        
        if (!userRepo.existsByEmail("admin@admin.com")){
            User user = new User();

            user.setEmail("admin@admin.com");
            user.setName("Harshal Admin");
            user.setPassword(passwordEncoder.encode("4321"));
            user.setRole(Role.ADMIN);
            userRepo.save(user);
            System.out.println("Admin created successfully");
        }
    }

    
}
