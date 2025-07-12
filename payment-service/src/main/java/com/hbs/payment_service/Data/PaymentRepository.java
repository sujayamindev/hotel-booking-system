package com.hbs.payment_service.Data;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Integer> {

    // Method to find payments by user ID
    List<Payment> findByUserId(int userId);

    // Method to find payments by booking ID
    List<Payment> findByBookingId(int bookingId);

    // Method to find payments by status
    List<Payment> findByPaymentStatus(String status);
}
