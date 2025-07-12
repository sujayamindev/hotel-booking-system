package com.hbs.payment_service.Controller;

import com.hbs.payment_service.Data.Payment;
import com.hbs.payment_service.Service.PaymentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Date;
import java.util.List;

@RestController
public class PaymentController {

    @Autowired
    private PaymentService paymentService;

    // Get all payments
    @GetMapping(path = "/payments")
    public List<Payment> getAllPayments() {
        return paymentService.getAllPayments();
    }

    // Get payment by ID
    @GetMapping(path = "/payments/{id}")
    public Payment getPaymentById(@PathVariable int id) {
        return paymentService.getPaymentsById(id);
    }

    // Get payments by user ID
    @GetMapping(path = "/payments/user/{userId}")
    public List<Payment> getPaymentsByUserId(@PathVariable int userId) {
        return paymentService.getPaymentsByUserId(userId);
    }

    // Get payments by booking ID
    @GetMapping(path = "/payments/booking/{bookingId}")
    public List<Payment> getPaymentsByBookingId(@PathVariable int bookingId) {
        return paymentService.getPaymentsByBookingId(bookingId);
    }

    // Get payments by status
    @GetMapping(path = "/payments/status", params = "status")
    public List<Payment> getPaymentsByStatus(@RequestParam String status) {
        return paymentService.getPaymentsByStatus(status);
    }

    // Save a new payment
    @PostMapping(path = "/payments")
    public ResponseEntity<?> processPayment(@RequestBody Payment payment) {
        String validationError = validatePaymentFields(payment, false);
        if (validationError != null) {
            return ResponseEntity.badRequest().body(validationError);
        }
        Payment newPayment = new Payment();
        newPayment.setBookingId(payment.getBookingId());
        newPayment.setUserId(payment.getUserId());
        newPayment.setCardHolderName(payment.getCardHolderName());
        newPayment.setAmount(payment.getAmount());
        newPayment.setPaymentStatus("PAID");

        Payment savedPayment = paymentService.savePayment(newPayment);
        return ResponseEntity.ok(savedPayment);
    }

    // Update already existing payment
    @PutMapping(path = "/payments/{id}")
    public ResponseEntity<?> updatePayment(@PathVariable int id, @RequestBody Payment payment) {
        String validationError = validatePaymentFields(payment, true);
        if (validationError != null) {
            return ResponseEntity.badRequest().body(validationError);
        }
        Payment updatedPayment = paymentService.updatePayment(id, payment);
        return ResponseEntity.ok(updatedPayment);
    }

    // Delete a payment by ID
    @DeleteMapping(path = "/payments/{id}")
    public ResponseEntity<Void> deletePayment(@PathVariable int id) {
        paymentService.deletePayment(id);
        return ResponseEntity.noContent().build();
    }

    // Utility method to validate payment fields for create and update
    private String validatePaymentFields(Payment payment, boolean isUpdate) {
        if (payment.getBookingId() <= 0) return "Booking ID is required and must be positive";
        if (payment.getUserId() <= 0) return "User ID is required and must be positive";
        if (payment.getCardHolderName() == null || payment.getCardHolderName().trim().isEmpty()) return "Card holder name is required";
        if (payment.getAmount() <= 0) return "Amount must be positive";
        return null;
    }
}
