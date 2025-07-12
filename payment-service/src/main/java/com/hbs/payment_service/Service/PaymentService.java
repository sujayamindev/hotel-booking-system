package com.hbs.payment_service.Service;

import com.hbs.payment_service.Data.Payment;
import com.hbs.payment_service.Data.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PaymentService {

    @Autowired
    private PaymentRepository paymentRepository;

    // Get all payments
    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }

    // Get payment by ID
    public Payment getPaymentsById(int id) {
        return paymentRepository.findById(id).orElse(null);
    }

    // Get payments by user ID
    public List<Payment> getPaymentsByUserId(int userId) {
        return paymentRepository.findByUserId(userId);
    }

    // Get payments by booking ID
    public List<Payment> getPaymentsByBookingId(int bookingId) {
        return paymentRepository.findByBookingId(bookingId);
    }

    // Get payments by status
    public List<Payment> getPaymentsByStatus(String status) {
        return paymentRepository.findByPaymentStatus(status);
    }

    // Save a new payment
    public Payment savePayment(Payment payment) {
        return paymentRepository.save(payment);
    }

    // Update an existing payment
    public Payment updatePayment(int id, Payment payment) {
        if (paymentRepository.existsById(id)) {
            return paymentRepository.save(payment);
        } else {
            throw new RuntimeException("Payment not found with ID: " + id);
        }
    }

    // Delete a payment by ID
    public void deletePayment(int id) {
        if (paymentRepository.existsById(id)) {
            paymentRepository.deleteById(id);
        } else {
            throw new RuntimeException("Payment not found with ID: " + id);
        }
    }
}
