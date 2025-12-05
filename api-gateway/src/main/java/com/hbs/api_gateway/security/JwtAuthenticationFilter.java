package com.hbs.api_gateway.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Arrays;
import java.util.List;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    @Autowired
    private JwtUtil jwtUtil;

    // Paths that don't require authentication
    private static final List<String> PUBLIC_PATHS = Arrays.asList(
            "/api/user-service/login",
            "/api/user-service/signup",
            "/api/room-service/hotels",
            "/api/room-service/room-types",
            "/api/room-availability"
    );

    // Paths that should be completely excluded from filter
    private static final List<String> EXCLUDED_PATHS = Arrays.asList(
            "/api/user-service/login",
            "/api/user-service/signup"
    );

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {

        String path = request.getRequestURI();
        String method = request.getMethod();

        // Allow preflight requests
        if ("OPTIONS".equalsIgnoreCase(method)) {
            filterChain.doFilter(request, response);
            return;
        }

        // Check if path is public (allow without token)
        if (isPublicPath(path, method)) {
            filterChain.doFilter(request, response);
            return;
        }

        // Get Authorization header
        String authHeader = request.getHeader("Authorization");

        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            // No token provided - for some endpoints this is okay, let the service handle it
            // For protected endpoints, return 401
            if (isProtectedPath(path)) {
                response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                response.setContentType("application/json");
                response.getWriter().write("{\"error\": \"No authentication token provided\"}");
                return;
            }
            filterChain.doFilter(request, response);
            return;
        }

        String token = authHeader.substring(7);

        try {
            if (jwtUtil.validateToken(token)) {
                // Token is valid - add user info to request attributes for downstream services
                request.setAttribute("userId", jwtUtil.extractUserId(token));
                request.setAttribute("userEmail", jwtUtil.extractEmail(token));
                request.setAttribute("userType", jwtUtil.extractUserType(token));
                filterChain.doFilter(request, response);
            } else {
                response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                response.setContentType("application/json");
                response.getWriter().write("{\"error\": \"Invalid or expired token\"}");
            }
        } catch (Exception e) {
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            response.setContentType("application/json");
            response.getWriter().write("{\"error\": \"Token validation failed\"}");
        }
    }

    private boolean isPublicPath(String path, String method) {
        // Allow GET requests to public endpoints
        if ("GET".equalsIgnoreCase(method)) {
            if (path.startsWith("/api/room-service/hotels") ||
                path.startsWith("/api/room-service/room-types") ||
                path.equals("/api/room-availability")) {
                return true;
            }
        }

        // Always public paths
        for (String publicPath : EXCLUDED_PATHS) {
            if (path.equals(publicPath) || path.startsWith(publicPath)) {
                return true;
            }
        }

        return false;
    }

    private boolean isProtectedPath(String path) {
        // Paths that require authentication
        return path.startsWith("/api/create-booking") ||
               path.startsWith("/api/booking-service/bookings") ||
               path.startsWith("/api/payment-service") ||
               path.startsWith("/api/user-service/me") ||
               path.startsWith("/api/user-service/users") ||
               path.startsWith("/api/room-types/manage");
    }

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        String path = request.getRequestURI();
        // Completely skip filter for these paths
        return path.equals("/api/user-service/login") || 
               path.equals("/api/user-service/signup");
    }
}
