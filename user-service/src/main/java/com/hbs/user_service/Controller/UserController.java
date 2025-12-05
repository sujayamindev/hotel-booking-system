package com.hbs.user_service.Controller;

import com.hbs.user_service.Data.User;
import com.hbs.user_service.Data.UserRepository;
import com.hbs.user_service.Service.UserService;
import com.hbs.user_service.Security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.util.List;
import java.util.Map;
import java.util.HashMap;
import java.util.regex.Pattern;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.JsonNode;

@RestController
public class UserController {

    @Autowired
    private UserService userService;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtUtil jwtUtil;

    private final ObjectMapper objectMapper = new ObjectMapper();

    private static final Pattern EMAIL_PATTERN = Pattern.compile(
            "^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$");

    private static final Pattern PASSWORD_PATTERN = Pattern.compile(
            "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[!@#$%^&*()_+\\-=.])[A-Za-z\\d!@#$%^&*()_+\\-=.]{8,}$"); // min 8 chars, 1 lower, 1 upper, 1 digit, 1 special

    // Get all users
    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }

    // Login endpoint: Authenticates user and returns JWT token
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        String email = credentials.get("email");
        String password = credentials.get("password");
        if (email == null || email.trim().isEmpty() || password == null || password.trim().isEmpty()) {
            return ResponseEntity.badRequest().body("Email and password are required and cannot be empty");
        }
        
        ResponseEntity<?> loginResponse = userService.login(email, password);
        if (loginResponse.getStatusCode().is2xxSuccessful()) {
            Object userObj = loginResponse.getBody();
            if (userObj instanceof Map) {
                Map<?, ?> userData = (Map<?, ?>) userObj;
                int userId = (int) userData.get("userId");
                String userEmail = String.valueOf(userData.get("email"));
                String userType = String.valueOf(userData.get("userType"));
                
                // Generate JWT token
                String token = jwtUtil.generateToken(userId, userEmail, userType);
                
                // Return token along with user data
                Map<String, Object> response = new HashMap<>((Map<String, Object>) userData);
                response.put("token", token);
                return ResponseEntity.ok(response);
            }
        }
        return loginResponse;
    }

    // Get current user info from JWT token
    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(HttpServletRequest request) {
        String authHeader = request.getHeader("Authorization");
        
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return ResponseEntity.status(401).body("No token provided");
        }
        
        String token = authHeader.substring(7); // Remove "Bearer " prefix
        
        try {
            if (!jwtUtil.validateToken(token)) {
                return ResponseEntity.status(401).body("Invalid or expired token");
            }
            
            Integer userId = jwtUtil.extractUserId(token);
            User user = userService.getUserById(userId);
            
            if (user != null) {
                // Return user data without password
                Map<String, Object> response = new HashMap<>();
                response.put("userId", user.getUserId());
                response.put("firstName", user.getFirstName());
                response.put("lastName", user.getLastName());
                response.put("email", user.getEmail());
                response.put("phone_number", user.getPhoneNumber());
                response.put("address_line1", user.getAddress1());
                response.put("address_line2", user.getAddress2());
                response.put("city", user.getCity());
                response.put("state", user.getState());
                response.put("postal_code", user.getPostalCode());
                response.put("country", user.getCountry());
                response.put("userType", user.getUserType());
                return ResponseEntity.ok(response);
            }
            return ResponseEntity.status(404).body("User not found");
        } catch (Exception e) {
            return ResponseEntity.status(401).body("Invalid token");
        }
    }

    // Validate token endpoint (for API Gateway to use)
    @GetMapping("/validate-token")
    public ResponseEntity<?> validateToken(HttpServletRequest request) {
        String authHeader = request.getHeader("Authorization");
        
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return ResponseEntity.status(401).body(Map.of("valid", false, "message", "No token provided"));
        }
        
        String token = authHeader.substring(7);
        
        try {
            if (jwtUtil.validateToken(token)) {
                Map<String, Object> response = new HashMap<>();
                response.put("valid", true);
                response.put("userId", jwtUtil.extractUserId(token));
                response.put("email", jwtUtil.extractEmail(token));
                response.put("userType", jwtUtil.extractUserType(token));
                return ResponseEntity.ok(response);
            }
            return ResponseEntity.status(401).body(Map.of("valid", false, "message", "Invalid token"));
        } catch (Exception e) {
            return ResponseEntity.status(401).body(Map.of("valid", false, "message", "Token validation failed"));
        }
    }

    // Logout endpoint (for client-side token removal)
    @PostMapping("/logout")
    public ResponseEntity<?> logout() {
        // With JWT, logout is handled client-side by removing the token
        // This endpoint can be used for logging or token blacklisting if needed
        return ResponseEntity.ok(Map.of("message", "Logged out successfully"));
    }

    // Signup endpoint
    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody String userJson) {
        try {
            JsonNode node = objectMapper.readTree(userJson);
            String[] requiredFields = {"firstName", "lastName", "email", "password", "phoneNumber", "address1", "city", "state", "postalCode", "country"};
            for (String field : requiredFields) {
                if (!node.has(field)) {
                    return ResponseEntity.badRequest().body(field + " is required");
                }
            }
            User user = objectMapper.treeToValue(node, User.class);
            String validationError = validateUserFields(user, false);
            if (validationError != null) {
                return ResponseEntity.badRequest().body(validationError);
            }
            return userService.signup(user);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Invalid request body: " + e.getMessage());
        }
    }

    // Update user info
    @PutMapping("/users/{userId}")
    public ResponseEntity<?> updateUser(@PathVariable int userId, @RequestBody String userJson) {
        try {
            JsonNode node = objectMapper.readTree(userJson);
            String[] requiredFields = {"firstName", "lastName", "email", "phoneNumber", "address1", "city", "state", "postalCode", "country", "userType"};
            for (String field : requiredFields) {
                if (!node.has(field)) {
                    return ResponseEntity.badRequest().body(field + " is required");
                }
            }
            User user = objectMapper.treeToValue(node, User.class);
            String validationError = validateUserFields(user, true);
            if (validationError != null) {
                return ResponseEntity.badRequest().body(validationError);
            }
            // Check for duplicate email if changed
            User existingUser = userService.getUserById(userId);
            if (existingUser != null && user.getEmail() != null && !user.getEmail().equals(existingUser.getEmail())) {
                if (userRepository.existsByEmail(user.getEmail())) {
                    return ResponseEntity.badRequest().body("Email already exists");
                }
            }
            return userService.updateUser(userId, user);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Invalid request body: " + e.getMessage());
        }
    }

    // Delete user
    @DeleteMapping("/users/{userId}")
    public ResponseEntity<?> deleteUser(@PathVariable int userId) {
        return userService.deleteUser(userId);
    }

    // Get user by userId
    @GetMapping("/users/{userId}")
    public ResponseEntity<?> getUserById(@PathVariable int userId) {
        User user = userService.getUserById(userId);
        if (user != null) {
            return ResponseEntity.ok(user);
        } else {
            return ResponseEntity.status(404).body("User not found");
        }
    }

    // Utility method to validate user fields for signup and update
    private String validateUserFields(User user, boolean isUpdate) {
        if (!isUpdate && (user.getFirstName() == null || user.getFirstName().trim().isEmpty())) return "First name is required";
        if (!isUpdate && (user.getLastName() == null || user.getLastName().trim().isEmpty())) return "Last name is required";
        if (user.getEmail() == null || user.getEmail().trim().isEmpty()) return "Email is required";
        if (!EMAIL_PATTERN.matcher(user.getEmail()).matches()) return "Invalid email format";
        if (!isUpdate && userRepository != null && userRepository.existsByEmail(user.getEmail())) return "Email already exists";
        if (!isUpdate && (user.getPassword() == null || user.getPassword().trim().isEmpty())) return "Password is required";
        if (!isUpdate && !PASSWORD_PATTERN.matcher(user.getPassword()).matches()) return "Password must be at least 8 characters, include a lowercase letter, an uppercase letter, a number, and a special character";
        if (!isUpdate && (user.getPhoneNumber() == null || user.getPhoneNumber().trim().isEmpty())) return "Phone number is required";
        if (!isUpdate && (user.getAddress1() == null || user.getAddress1().trim().isEmpty())) return "Address line 1 is required";
        if (!isUpdate && (user.getCity() == null || user.getCity().trim().isEmpty())) return "City is required";
        if (!isUpdate && (user.getState() == null || user.getState().trim().isEmpty())) return "State is required";
        if (!isUpdate && (user.getPostalCode() == null || user.getPostalCode().trim().isEmpty())) return "Postal code is required";
        if (!isUpdate && (user.getCountry() == null || user.getCountry().trim().isEmpty())) return "Country is required";
        if (isUpdate && (user.getUserType() == null || user.getUserType().trim().isEmpty())) return "User type is required for update";
        return null;
    }
}
