package com.hbs.booking_service.Security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

/**
 * Checks who may use booking-service, based on the identity the API gateway verified from the JWT.
 *
 * The gateway sets X-Auth-User-Id and X-Auth-User-Type on every request it forwards for a signed-in user
 * (and strips any client-supplied copies). Requests without them come from the gateway's own controllers
 * (create-booking, room availability), which are only reachable inside the Docker network.
 *
 * - Admins: everything.
 * - Other signed-in users: only GET /bookings/user/{their own id}.
 */
@Component
public class CallerAccessFilter extends OncePerRequestFilter {

    private static final String OWN_LIST_PREFIX = "/bookings/user/";

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
            throws ServletException, IOException {
        String callerType = request.getHeader("X-Auth-User-Type");
        String callerId = request.getHeader("X-Auth-User-Id");

        if (callerType == null || "admin".equalsIgnoreCase(callerType)) {
            chain.doFilter(request, response);
            return;
        }

        String path = request.getServletPath() + (request.getPathInfo() != null ? request.getPathInfo() : "");
        boolean ownList = "GET".equalsIgnoreCase(request.getMethod()) && callerId != null
                && (path.equals(OWN_LIST_PREFIX + callerId) || path.equals(OWN_LIST_PREFIX + callerId + "/"));
        if (ownList) {
            chain.doFilter(request, response);
            return;
        }

        response.setStatus(HttpServletResponse.SC_FORBIDDEN);
        response.setContentType("application/json");
        response.getWriter().write("{\"error\": \"You can only view your own bookings\"}");
    }
}
