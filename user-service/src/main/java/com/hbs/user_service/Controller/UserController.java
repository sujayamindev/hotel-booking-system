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
            "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[!@#$%^&*()_+\\-=.])[A-Za-z\\d!@#$%^&*()_+\\-=.]{8,}$");

    /**
     * Retrieves all users from the system
     * 
     * @return List of all users
     */
    @GetMapping("/users")
    public ResponseEntity<?> getAllUsers(@RequestHeader(value = "X-Auth-User-Type", required = false) String callerType) {
        if (!"admin".equalsIgnoreCase(callerType)) {
            return ResponseEntity.status(403).body("Admin access required");
        }
        return ResponseEntity.ok(userService.getAllUsers());
    }

    /**
     * True when the gateway-verified caller is an admin or the owner of the account.
     * X-Auth-User-Id / X-Auth-User-Type are set by the API gateway from the JWT; it removes any client-supplied values.
     */
    private boolean isOwnerOrAdmin(int userId, String callerId, String callerType) {
        return "admin".equalsIgnoreCase(callerType) || String.valueOf(userId).equals(callerId);
    }

    /**
     * Authenticates a user and generates a JWT token
     * 
     * @param credentials Map containing 'email' and 'password' fields
     * @return ResponseEntity with JWT token and user data if successful, error message otherwise
     */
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
                
                String token = jwtUtil.generateToken(userId, userEmail, userType);
                
                Map<String, Object> response = new HashMap<>((Map<String, Object>) userData);
                response.put("token", token);
                return ResponseEntity.ok(response);
            }
        }
        return loginResponse;
    }

    /**
     * Retrieves current user information from JWT token
     * 
     * @param request HTTP request containing Authorization header with Bearer token
     * @return ResponseEntity with user data if token valid, 401 error otherwise
     */
    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(HttpServletRequest request) {
        String authHeader = request.getHeader("Authorization");
        
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return ResponseEntity.status(401).body("No token provided");
        }
        
        String token = authHeader.substring(7);
        
        try {
            if (!jwtUtil.validateToken(token)) {
                return ResponseEntity.status(401).body("Invalid or expired token");
            }
            
            Integer userId = jwtUtil.extractUserId(token);
            User user = userService.getUserById(userId);
            
            if (user != null) {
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

    /**
     * Validates a JWT token (used by API Gateway for authentication)
     * 
     * @param request HTTP request containing Authorization header with Bearer token
     * @return ResponseEntity with token validity status and user claims if valid
     */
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

    /**
     * Logs out a user (with JWT, logout is handled client-side)
     * This endpoint can be extended for token blacklisting if needed
     * 
     * @return ResponseEntity with success message
     */
    @PostMapping("/logout")
    public ResponseEntity<?> logout() {
        return ResponseEntity.ok(Map.of("message", "Logged out successfully"));
    }

    /**
     * Registers a new user in the system
     * 
     * @param userJson JSON string containing user registration details
     * @return ResponseEntity with created user data if successful, validation error otherwise
     */
    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody String userJson,
                                    @RequestHeader(value = "X-Auth-User-Type", required = false) String callerType) {
        try {
            JsonNode node = objectMapper.readTree(userJson);
            String[] requiredFields = {"firstName", "lastName", "email", "password", "phoneNumber", "address1", "city", "state", "postalCode", "country"};
            for (String field : requiredFields) {
                if (!node.has(field)) {
                    return ResponseEntity.badRequest().body(field + " is required");
                }
            }
            User user = objectMapper.treeToValue(node, User.class);
            // Only an admin (identified by the gateway) may choose the account type; everyone else signs up as a guest
            if (!"admin".equalsIgnoreCase(callerType)) {
                user.setUserType("guest");
            }
            String validationError = validateUserFields(user, false);
            if (validationError != null) {
                return ResponseEntity.badRequest().body(validationError);
            }
            return userService.signup(user);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Invalid request body: " + e.getMessage());
        }
    }

    /**
     * Updates an existing user's information
     * 
     * @param userId ID of the user to update
     * @param userJson JSON string containing updated user details
     * @return ResponseEntity with updated user data if successful, validation error otherwise
     */
    @PutMapping("/users/{userId}")
    public ResponseEntity<?> updateUser(@PathVariable int userId, @RequestBody String userJson,
                                        @RequestHeader(value = "X-Auth-User-Id", required = false) String callerId,
                                        @RequestHeader(value = "X-Auth-User-Type", required = false) String callerType) {
        if (!isOwnerOrAdmin(userId, callerId, callerType)) {
            return ResponseEntity.status(403).body("You can only update your own account");
        }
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
            User existingUser = userService.getUserById(userId);
            // Only an admin may change an account's type; for anyone else keep the stored value
            if (existingUser != null && !"admin".equalsIgnoreCase(callerType)) {
                user.setUserType(existingUser.getUserType());
            }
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

    /**
     * Deletes a user from the system
     * 
     * @param userId ID of the user to delete
     * @return ResponseEntity from userService.deleteUser()
     */
    @DeleteMapping("/users/{userId}")
    public ResponseEntity<?> deleteUser(@PathVariable int userId,
                                        @RequestHeader(value = "X-Auth-User-Type", required = false) String callerType) {
        if (!"admin".equalsIgnoreCase(callerType)) {
            return ResponseEntity.status(403).body("Admin access required");
        }
        return userService.deleteUser(userId);
    }

    /**
     * Retrieves a user by their unique ID
     * 
     * @param userId ID of the user to retrieve
     * @return ResponseEntity with user data if found, 404 error otherwise
     */
    @GetMapping("/users/{userId}")
    public ResponseEntity<?> getUserById(@PathVariable int userId,
                                         @RequestHeader(value = "X-Auth-User-Id", required = false) String callerId,
                                         @RequestHeader(value = "X-Auth-User-Type", required = false) String callerType) {
        if (!isOwnerOrAdmin(userId, callerId, callerType)) {
            return ResponseEntity.status(403).body("You can only view your own account");
        }
        User user = userService.getUserById(userId);
        if (user != null) {
            return ResponseEntity.ok(user);
        } else {
            return ResponseEntity.status(404).body("User not found");
        }
    }

    /**
     * Validates user field requirements for signup and update operations
     * 
     * @param user User object to validate
     * @param isUpdate true if validating for update operation, false for signup
     * @return Validation error message if validation fails, null if all validations pass
     */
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
