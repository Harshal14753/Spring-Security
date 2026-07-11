package com.springsecurityjwt.repo;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.springsecurityjwt.entity.User;

public interface UserRepo extends JpaRepository<User, Integer> {

    public Optional<User> findByEmail(String email);

    public boolean existsByEmail(String email);

}
