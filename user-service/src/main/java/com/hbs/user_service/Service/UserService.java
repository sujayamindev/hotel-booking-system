package com.hbs.user_service.Service;

import com.hbs.user_service.Data.User;
import com.hbs.user_service.Data.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    // Get all users from the database
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    // Get a user by their ID
    public User getUserById(int userId) {
        return userRepository.findById(userId).orElse(null);
    }

    // Hash a password using SHA-256
    private String hashPassword(String password) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(password.getBytes(StandardCharsets.UTF_8));
            StringBuilder hexString = new StringBuilder();
            for (byte b : hash) {
                String hex = Integer.toHexString(0xff & b);
                if (hex.length() == 1) hexString.append('0');
                hexString.append(hex);
            }
            return hexString.toString();
        } catch (NoSuchAlgorithmException e) {
            throw new RuntimeException("Error hashing password", e);
        }
    }

    // Authenticate user by email and password
    public ResponseEntity<?> login(String email, String password) {
        User user = userRepository.findByEmail(email);
        String errorMsg = "Invalid email or password";
        if (user == null) {
            return ResponseEntity.badRequest().body(errorMsg);
        }
        String hashedPassword = hashPassword(password);
        if (!user.getPassword().equals(hashedPassword)) {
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

    // Register a new user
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

    // Update an existing user's information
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

    // Delete a user by their ID
    public ResponseEntity<?> deleteUser(int userId) {
        User existingUser = userRepository.findById(userId).orElse(null);
        if (existingUser == null) {
            return ResponseEntity.notFound().build();
        }
        userRepository.delete(existingUser);
        return ResponseEntity.ok("User deleted successfully");
    }

}
