package com.hbs.user_service.Controller;

import com.hbs.user_service.Data.User;
import com.hbs.user_service.Data.UserRepository;
import com.hbs.user_service.Service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import java.util.List;
import java.util.Map;
import java.util.regex.Pattern;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.JsonNode;

@RestController
public class UserController {

    @Autowired
    private UserService userService;

    @Autowired
    private UserRepository userRepository;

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

    // Login endpoint: Authenticates user and sets a cookie if successful
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials, HttpServletResponse response) {
        String email = credentials.get("email");
        String password = credentials.get("password");
        if (email == null || email.trim().isEmpty() || password == null || password.trim().isEmpty()) {
            return ResponseEntity.badRequest().body("Email and password are required and cannot be empty");
        }
        ResponseEntity<?> loginResponse = userService.login(email, password);
        if (loginResponse.getStatusCode().is2xxSuccessful()) {
            // Assuming loginResponse.getBody() returns a Map or User object
            Object userObj = loginResponse.getBody();
            String userId = null;
            String userEmail = null;
            String userType = null;
            if (userObj instanceof Map) {
                Map<?,?> userData = (Map<?,?>) userObj;
                userId = String.valueOf(userData.get("userId"));
                userEmail = String.valueOf(userData.get("email"));
                userType = String.valueOf(userData.get("userType"));
            } else if (userObj instanceof User) {
                User user = (User) userObj;
                userId = String.valueOf(user.getUserId());
                userEmail = user.getEmail();
            }
            if (userId != null && userEmail != null && userType != null) {
                Cookie cookie = new Cookie("userData", userId + ":" + userEmail + ":" + userType);
                cookie.setPath("/");
                cookie.setHttpOnly(false); // Set to true if you don't want JS to access
                cookie.setMaxAge(60 * 60 * 24); // 1 day
                cookie.setSecure(false); // Allow over HTTP for local dev; set true in production with HTTPS
                cookie.setDomain("localhost"); // Ensure cookie is available to frontend (adjust for prod)
                response.addCookie(cookie);
            }
        }
        return loginResponse;
    }

    // Get current user info from cookie (for session management)
    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(HttpServletRequest request) {
        Cookie[] cookies = request.getCookies();
        if (cookies != null) {
            for (Cookie cookie : cookies) {
                if ("userData".equals(cookie.getName())) {
                    String[] parts = cookie.getValue().split(":");
                    if (parts.length >= 1) {
                        String userId = parts[0];
                        // Fetch user from DB using userId
                        try {
                            User user = userService.getUserById((int) Long.parseLong(userId));
                            if (user != null) {
                                // Return the full user object (including userType)
                                return ResponseEntity.ok(user);
                            }
                        } catch (Exception e) {
                            return ResponseEntity.status(401).body("Invalid user");
                        }
                    }
                }
            }
        }
        return ResponseEntity.status(401).body("Not authenticated");
    }

    // Logout endpoint: Removes user session cookie
    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpServletRequest request, HttpServletResponse response) {
        // Remove userData cookie
        Cookie cookie = new Cookie("userData", null);
        cookie.setPath("/");
        cookie.setMaxAge(0); // Delete cookie
        cookie.setHttpOnly(false); // Match login settings
        cookie.setSecure(false); // Match login settings
        cookie.setDomain("localhost"); // Match login settings
        response.addCookie(cookie);
        return ResponseEntity.ok("Logged out");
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
