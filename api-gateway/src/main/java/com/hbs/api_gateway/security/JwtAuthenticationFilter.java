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

    /**
     * Public paths that don't require JWT authentication
     */
    private static final List<String> PUBLIC_PATHS = Arrays.asList(
            "/api/user-service/login",
            "/api/user-service/signup",
            "/api/room-service/hotels",
            "/api/room-service/room-types",
            "/api/room-availability",
            "/actuator/health",
            "/actuator/info"
    );

    /**
     * Paths that should be completely excluded from this filter
     */
    private static final List<String> EXCLUDED_PATHS = Arrays.asList(
            "/api/user-service/login",
            "/api/user-service/signup"
    );

    /**
     * Filters incoming HTTP requests to validate JWT tokens
     * Public paths and OPTIONS requests are allowed without authentication
     * 
     * @param request HTTP request
     * @param response HTTP response
     * @param filterChain Filter chain to continue processing
     * @throws ServletException if servlet error occurs
     * @throws IOException if I/O error occurs
     */
    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {

        String path = request.getRequestURI();
        String method = request.getMethod();

        if ("OPTIONS".equalsIgnoreCase(method)) {
            filterChain.doFilter(request, response);
            return;
        }

        if (isPublicPath(path, method)) {
            filterChain.doFilter(request, response);
            return;
        }

        String authHeader = request.getHeader("Authorization");

        boolean adminOnly = isAdminPath(path, method);

        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            if (adminOnly || isProtectedPath(path)) {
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
                String userType = jwtUtil.extractUserType(token);
                if (adminOnly && !"admin".equalsIgnoreCase(userType)) {
                    response.setStatus(HttpServletResponse.SC_FORBIDDEN);
                    response.setContentType("application/json");
                    response.getWriter().write("{\"error\": \"Admin access required\"}");
                    return;
                }
                request.setAttribute("userId", jwtUtil.extractUserId(token));
                request.setAttribute("userEmail", jwtUtil.extractEmail(token));
                request.setAttribute("userType", userType);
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

    /**
     * Checks if the request path is public and doesn't require authentication
     * 
     * @param path Request URI path
     * @param method HTTP method (GET, POST, etc.)
     * @return true if path is public, false otherwise
     */
    private boolean isPublicPath(String path, String method) {
        if ("GET".equalsIgnoreCase(method)) {
            if (path.startsWith("/api/room-service/hotels") ||
                path.startsWith("/api/room-service/room-types") ||
                path.equals("/api/room-availability")) {
                return true;
            }
        }

        for (String publicPath : EXCLUDED_PATHS) {
            if (path.equals(publicPath) || path.startsWith(publicPath)) {
                return true;
            }
        }

        return false;
    }

    /**
     * Checks if the request path requires JWT authentication
     * 
     * @param path Request URI path
     * @return true if path requires authentication, false otherwise
     */
    private boolean isProtectedPath(String path) {
        return path.startsWith("/api/create-booking") ||
               path.startsWith("/api/booking-service/bookings") ||
               path.startsWith("/api/payment-service") ||
               path.startsWith("/api/user-service/me") ||
               path.startsWith("/api/user-service/users") ||
               path.startsWith("/api/room-types/manage");
    }

    /**
     * Checks if the request changes hotels, room types or rooms, which only admins may do.
     * Reads (GET) stay public; the gateway's own booking flow calls room-service directly
     * and does not pass through this filter.
     *
     * @param path Request URI path
     * @param method HTTP method
     * @return true if the caller must be an admin
     */
    private boolean isAdminPath(String path, String method) {
        if (path.startsWith("/api/room-types/manage")) {
            return true;
        }
        return path.startsWith("/api/room-service/") && !"GET".equalsIgnoreCase(method);
    }

    /**
     * Determines if this filter should not be applied to the request
     * 
     * @param request HTTP request
     * @return true if filter should be skipped, false otherwise
     */
    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        String path = request.getRequestURI();
        return path.equals("/api/user-service/login") || 
               path.equals("/api/user-service/signup");
    }
}
