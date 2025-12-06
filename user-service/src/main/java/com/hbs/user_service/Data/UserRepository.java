package com.hbs.user_service.Data;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends JpaRepository<User, Integer> {
    
    /**
     * Finds a user by their email address
     * 
     * @param email Email address to search for
     * @return User object if found, null otherwise
     */
    User findByEmail(String email);

    /**
     * Checks if a user exists with the given email address
     * 
     * @param email Email address to check
     * @return true if user exists, false otherwise
     */
    boolean existsByEmail(String email);
}
