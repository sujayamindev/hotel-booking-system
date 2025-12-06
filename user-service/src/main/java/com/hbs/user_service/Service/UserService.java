package com.hbs.user_service.Service;

import com.hbs.user_service.Data.User;
import com.hbs.user_service.Data.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder(12);

    /**
     * Retrieves all users from the database
     * 
     * @return List of all users
     */
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    /**
     * Retrieves a user by their unique ID
     * 
     * @param userId The user's unique identifier
     * @return User object if found, null otherwise
     */
    public User getUserById(int userId) {
        return userRepository.findById(userId).orElse(null);
    }

    /**
     * Hashes a plain text password using BCrypt algorithm
     * 
     * @param password Plain text password to hash
     * @return BCrypt hashed password
     * @throws RuntimeException if hashing fails
     */
    private String hashPassword(String password) {
        try {
            return encoder.encode(password);
        } catch (Exception e) {
            throw new RuntimeException("Error hashing password", e);
        }
    }

    /**
     * Verifies a plain text password against a BCrypt hashed password
     * 
     * @param password Plain text password to verify
     * @param hashedPassword BCrypt hashed password to compare against
     * @return true if password matches, false otherwise
     */
    private boolean verifyPassword(String password, String hashedPassword) {
        return encoder.matches(password, hashedPassword);
    }

    /**
     * Authenticates a user with email and password credentials
     * 
     * @param email User's email address
     * @param password User's plain text password
     * @return ResponseEntity with user data if successful, error message otherwise
     */
    public ResponseEntity<?> login(String email, String password) {
        User user = userRepository.findByEmail(email);
        String errorMsg = "Invalid email or password";
        if (user == null) {
            return ResponseEntity.badRequest().body(errorMsg);
        }
        if (!verifyPassword(password, user.getPassword())) {
            return ResponseEntity.badRequest().body(errorMsg);
        }
        Map<String, Object> response = new HashMap<>();
        response.put("userId", user.getUserId());
        response.put("firstName", user.getFirstName());
        response.put("lastName", user.getLastName());
        response.put("email", user.getEmail());
        response.put("phone_number", user.getPhoneNumber());
        response.put("userType", user.getUserType());
        return ResponseEntity.ok(response);
    }

    /**
     * Registers a new user in the system
     * Hashes the password and sets default user type to 'guest' if not specified
     * 
     * @param user User object containing registration details
     * @return ResponseEntity with created user data if successful, error message otherwise
     */
    public ResponseEntity<?> signup(User user) {
        if (userRepository.existsByEmail(user.getEmail())) {
            return ResponseEntity.badRequest().body("Email already exists");
        }
        user.setPassword(hashPassword(user.getPassword()));
        if (user.getUserType() == null || user.getUserType().isEmpty()) {
            user.setUserType("guest");
        }
        User savedUser = userRepository.save(user);
        Map<String, Object> response = new HashMap<>();
        response.put("firstName", savedUser.getFirstName());
        response.put("lastName", savedUser.getLastName());
        response.put("email", savedUser.getEmail());
        response.put("phone_number", savedUser.getPhoneNumber());
        response.put("address_line1", savedUser.getAddress1());
        response.put("address_line2", savedUser.getAddress2());
        response.put("city", savedUser.getCity());
        response.put("state", savedUser.getState());
        response.put("postal_code", savedUser.getPostalCode());
        response.put("country", savedUser.getCountry());
        response.put("userType", savedUser.getUserType());
        return ResponseEntity.ok(response);
    }

    /**
     * Updates an existing user's information
     * Preserves existing password if not provided in update
     * 
     * @param userId ID of the user to update
     * @param updatedUser User object with updated information
     * @return ResponseEntity with updated user data if successful, 404 if user not found
     */
    public ResponseEntity<?> updateUser(int userId, User updatedUser) {
        User existingUser = userRepository.findById(userId).orElse(null);
        if (existingUser == null) {
            return ResponseEntity.notFound().build();
        }
        if (updatedUser.getPassword() != null && !updatedUser.getPassword().isEmpty()) {
            updatedUser.setPassword(hashPassword(updatedUser.getPassword()));
        } else {
            updatedUser.setPassword(existingUser.getPassword());
        }
        updatedUser.setUserId(userId);
        User savedUser = userRepository.save(updatedUser);
        Map<String, Object> response = new HashMap<>();
        response.put("userId", savedUser.getUserId());
        response.put("firstName", savedUser.getFirstName());
        response.put("lastName", savedUser.getLastName());
        response.put("email", savedUser.getEmail());
        response.put("phone_number", savedUser.getPhoneNumber());
        response.put("address_line1", savedUser.getAddress1());
        response.put("address_line2", savedUser.getAddress2());
        response.put("city", savedUser.getCity());
        response.put("state", savedUser.getState());
        response.put("postal_code", savedUser.getPostalCode());
        response.put("country", savedUser.getCountry());
        response.put("userType", savedUser.getUserType());
        return ResponseEntity.ok(response);
    }

    /**
     * Deletes a user from the system
     * 
     * @param userId ID of the user to delete
     * @return ResponseEntity with success message if deleted, 404 if user not found
     */
    public ResponseEntity<?> deleteUser(int userId) {
        User existingUser = userRepository.findById(userId).orElse(null);
        if (existingUser == null) {
            return ResponseEntity.notFound().build();
        }
        userRepository.delete(existingUser);
        return ResponseEntity.ok("User deleted successfully");
    }

}
