package com.hbs.api_gateway.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletRequestWrapper;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Collections;
import java.util.Enumeration;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.regex.Pattern;

/**
 * Authenticates and authorises every request that reaches the gateway.
 *
 * Access rules:
 * - Public: login, signup, GET of hotels / room types / rooms / room availability, health checks.
 * - Admin only: any change to hotels, room types or rooms, room-type management, listing or deleting users.
 * - Owner or admin: reading or updating a single user (/api/user-service/users/{id}),
 *   listing bookings or payments (/api/booking-service/bookings/user/{id}, /api/payment-service/payments/user/{id}).
 * - Admin only: every other booking-service and payment-service route.
 * - Signed in: everything else under /api (for example create-booking).
 *
 * The caller's verified identity is passed to the services in X-Auth-User-Id and X-Auth-User-Type.
 * Any client-supplied values for those headers are removed first, so services can trust them.
 */
@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    public static final String USER_ID_HEADER = "X-Auth-User-Id";
    public static final String USER_TYPE_HEADER = "X-Auth-User-Type";

    private static final String USERS_PREFIX = "/api/user-service/users/";
    private static final String BOOKING_SERVICE = "/api/booking-service/";
    private static final String PAYMENT_SERVICE = "/api/payment-service/";
    private static final Pattern MULTIPLE_SLASHES = Pattern.compile("/{2,}");

    @Autowired
    private JwtUtil jwtUtil;

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {

        // Reject paths that could be read differently here and by the router
        if (isSuspiciousUri(request.getRequestURI())) {
            writeError(response, HttpServletResponse.SC_BAD_REQUEST, "Invalid request path");
            return;
        }

        String path = normalizedPath(request);
        String method = request.getMethod().toUpperCase(Locale.ROOT);

        if ("OPTIONS".equals(method)) {
            filterChain.doFilter(request, response);
            return;
        }

        // Identify the caller, if a token was sent
        Integer userId = null;
        String userType = null;
        String authHeader = request.getHeader("Authorization");
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7);
            boolean valid;
            try {
                valid = jwtUtil.validateToken(token);
                if (valid) {
                    userId = jwtUtil.extractUserId(token);
                    userType = jwtUtil.extractUserType(token);
                }
            } catch (Exception e) {
                valid = false;
            }
            if (!valid) {
                writeError(response, HttpServletResponse.SC_UNAUTHORIZED, "Invalid or expired token");
                return;
            }
        }
        boolean signedIn = userId != null;
        boolean admin = signedIn && "admin".equalsIgnoreCase(userType);

        if (!isPublic(path, method)) {
            if (!signedIn) {
                writeError(response, HttpServletResponse.SC_UNAUTHORIZED, "No authentication token provided");
                return;
            }
            if (isAdminOnly(path, method) && !admin) {
                writeError(response, HttpServletResponse.SC_FORBIDDEN, "Admin access required");
                return;
            }
            // Fail closed: below /users/, a non-admin may only use their own canonical id (no "+7", "07", extra segments)
            if (!admin && path.startsWith(USERS_PREFIX)) {
                String own = USERS_PREFIX + userId;
                if (!path.equals(own) && !path.equals(own + "/")) {
                    writeError(response, HttpServletResponse.SC_FORBIDDEN, "You can only access your own account");
                    return;
                }
            }
            // Bookings and payments: a non-admin may only list their own, by their own canonical id
            if (!admin && (path.startsWith(BOOKING_SERVICE) || path.startsWith(PAYMENT_SERVICE))
                    && !isOwnList(path, method, userId)) {
                writeError(response, HttpServletResponse.SC_FORBIDDEN, "You can only view your own bookings and payments");
                return;
            }
        }

        if (signedIn) {
            request.setAttribute("userId", userId);
            request.setAttribute("userType", userType);
        }
        // Errors thrown further down (by controllers or proxied services) are not token problems,
        // so they are not caught here.
        filterChain.doFilter(new TrustedHeadersRequest(request, userId, signedIn ? userType : null), response);
    }

    /** Paths anyone may call without a token. */
    private boolean isPublic(String path, String method) {
        if (path.equals("/api/user-service/login") || path.equals("/api/user-service/signup")
                || path.equals("/api/user-service/logout") || path.equals("/api/user-service/validate-token")) {
            return true;
        }
        if (path.startsWith("/actuator/")) {
            return true;
        }
        if ("GET".equals(method)) {
            return path.startsWith("/api/room-service/") || path.equals("/api/room-availability");
        }
        return !path.startsWith("/api/");
    }

    /** GET /api/booking-service/bookings/user/{own id} or /api/payment-service/payments/user/{own id}. */
    private boolean isOwnList(String path, String method, Integer userId) {
        if (!"GET".equals(method)) {
            return false;
        }
        for (String prefix : new String[]{BOOKING_SERVICE + "bookings/user/", PAYMENT_SERVICE + "payments/user/"}) {
            String own = prefix + userId;
            if (path.equals(own) || path.equals(own + "/")) {
                return true;
            }
        }
        return false;
    }

    /** Paths only admins may call. */
    private boolean isAdminOnly(String path, String method) {
        if (path.startsWith("/api/room-types/manage")) {
            return true;
        }
        if (path.startsWith("/api/room-service/") && !"GET".equals(method)) {
            return true;
        }
        if (path.equals("/api/user-service/users") || path.equals("/api/user-service/users/")) {
            return true;
        }
        return path.startsWith("/api/user-service/users/") && "DELETE".equals(method);
    }

    /**
     * The decoded, dot-segment-free path the router works with, with repeated slashes collapsed.
     */
    private String normalizedPath(HttpServletRequest request) {
        String path = request.getServletPath() + (request.getPathInfo() != null ? request.getPathInfo() : "");
        if (path.isEmpty()) {
            path = request.getRequestURI().substring(request.getContextPath().length());
        }
        return MULTIPLE_SLASHES.matcher(path).replaceAll("/");
    }

    /** Matrix parameters, encoded slashes/dots/backslashes, dot segments and empty segments are refused. */
    private boolean isSuspiciousUri(String rawUri) {
        String uri = rawUri.toLowerCase(Locale.ROOT);
        return uri.contains(";") || uri.contains("//") || uri.contains("\\") || uri.contains("/./") || uri.contains("/../")
                || uri.endsWith("/.") || uri.endsWith("/..")
                || uri.contains("%2f") || uri.contains("%2e") || uri.contains("%5c") || uri.contains("%3b");
    }

    private void writeError(HttpServletResponse response, int status, String message) throws IOException {
        response.setStatus(status);
        response.setContentType("application/json");
        response.getWriter().write("{\"error\": \"" + message + "\"}");
    }

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        return false;
    }

    /**
     * Drops any client-supplied identity headers and adds the verified ones.
     */
    private static final class TrustedHeadersRequest extends HttpServletRequestWrapper {
        private final Map<String, String> trusted = new LinkedHashMap<>();

        TrustedHeadersRequest(HttpServletRequest request, Integer userId, String userType) {
            super(request);
            if (userId != null) {
                trusted.put(USER_ID_HEADER, String.valueOf(userId));
            }
            if (userType != null) {
                trusted.put(USER_TYPE_HEADER, userType);
            }
        }

        private static boolean isIdentityHeader(String name) {
            return USER_ID_HEADER.equalsIgnoreCase(name) || USER_TYPE_HEADER.equalsIgnoreCase(name);
        }

        @Override
        public String getHeader(String name) {
            if (isIdentityHeader(name)) {
                return trusted.entrySet().stream().filter(e -> e.getKey().equalsIgnoreCase(name))
                        .map(Map.Entry::getValue).findFirst().orElse(null);
            }
            return super.getHeader(name);
        }

        @Override
        public Enumeration<String> getHeaders(String name) {
            if (isIdentityHeader(name)) {
                String value = getHeader(name);
                return value == null ? Collections.emptyEnumeration() : Collections.enumeration(List.of(value));
            }
            return super.getHeaders(name);
        }

        @Override
        public Enumeration<String> getHeaderNames() {
            List<String> names = Collections.list(super.getHeaderNames()).stream()
                    .filter(n -> !isIdentityHeader(n)).collect(java.util.stream.Collectors.toList());
            names.addAll(trusted.keySet());
            return Collections.enumeration(names);
        }
    }
}
