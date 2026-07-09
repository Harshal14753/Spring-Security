package com.manualsecurity.repo;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.manualsecurity.entiry.User;

public interface AuthRepo extends JpaRepository<User, Integer> {

    public Optional<User> findByEmail(String email);

    public boolean existsByEmail(String email);

}
