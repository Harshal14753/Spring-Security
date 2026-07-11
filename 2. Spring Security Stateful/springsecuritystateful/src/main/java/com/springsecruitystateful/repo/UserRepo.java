package com.springsecruitystateful.repo;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.springsecruitystateful.entity.User;

public interface UserRepo extends JpaRepository<User, Integer> {

    public Optional<User> findByEmail(String email);

    public boolean existsByEmail(String email);

    public void deleteById(int id);

}
