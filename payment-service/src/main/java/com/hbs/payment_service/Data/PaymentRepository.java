package com.hbs.payment_service.Data;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Integer> {

    // Method to find payments by user ID
    @Query(value = "SELECT p FROM Payment p WHERE p.userId = ?1")
    List<Payment> findByUserId(int userId);

    // Method to find payments by booking ID
    @Query(value = "SELECT p FROM Payment p WHERE p.bookingId = ?1")
    List<Payment> findByBookingId(int bookingId);

    // Method to find payments by status
    @Query(value = "SELECT p FROM Payment p WHERE p.paymentStatus = ?1")
    List<Payment> findByPaymentStatus(String status);
}
