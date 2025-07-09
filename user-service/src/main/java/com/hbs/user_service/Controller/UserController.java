package com.hbs.user_service.Controller;

import com.hbs.user_service.Data.User;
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

@RestController
public class UserController {

    @Autowired
    private UserService userService;

    // Get all users
    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }

    // Login endpoint
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials, HttpServletResponse response) {
        String email = credentials.get("email");
        String password = credentials.get("password");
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

    // Get current user info from cookie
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

    // Logout endpoint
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
    public ResponseEntity<?> signup(@RequestBody User user) {
        return userService.signup(user);
    }

    // Update user info
    @PutMapping("/users/{userId}")
    public ResponseEntity<?> updateUser(@PathVariable int userId, @RequestBody User user) {
        return userService.updateUser(userId, user);
    }

    // Delete user
    @DeleteMapping("/users/{userId}")
    public ResponseEntity<?> deleteUser(@PathVariable int userId) {
        return userService.deleteUser(userId);
    }

    // Get user based on userID
    @GetMapping("/users/{userId}")
    public ResponseEntity<?> getUserById(@PathVariable int userId) {
        User user = userService.getUserById(userId);
        if (user != null) {
            return ResponseEntity.ok(user);
        } else {
            return ResponseEntity.status(404).body("User not found");
        }
    }
}
