package com.hbs.user_service.Data;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends JpaRepository<User, Integer> {
    
    // Find a user by email address and return the user
    User findByEmail(String email);

    // Check if a user exists by email and return true if the given email exists
    boolean existsByEmail(String email);
}
