package com.hbs.api_gateway.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;

/**
 * Centralized configuration for microservice URLs.
 * URLs are loaded from application.properties and can be overridden via environment variables.
 */
@Configuration
public class ServiceUrlsConfig {

    @Value("${services.user.url:http://localhost:8081}")
    private String userServiceUrl;

    @Value("${services.room.url:http://localhost:8082}")
    private String roomServiceUrl;

    @Value("${services.booking.url:http://localhost:8083}")
    private String bookingServiceUrl;

    @Value("${services.payment.url:http://localhost:8084}")
    private String paymentServiceUrl;

    public String getUserServiceUrl() {
        return userServiceUrl;
    }

    public String getRoomServiceUrl() {
        return roomServiceUrl;
    }

    public String getBookingServiceUrl() {
        return bookingServiceUrl;
    }

    public String getPaymentServiceUrl() {
        return paymentServiceUrl;
    }
}
