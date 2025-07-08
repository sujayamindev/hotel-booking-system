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

    // Save a new payment
    @PostMapping(path = "/payments")
    public ResponseEntity<?> processPayment(@RequestBody Payment payment) {
        // Mock validation delay
        try { Thread.sleep(2000); } catch (InterruptedException ignored) {}

        Payment newPayment = new Payment();
        newPayment.setBookingId(payment.getBookingId());
        newPayment.setUserId(payment.getUserId());
        newPayment.setCardHolderName(payment.getCardHolderName());
        newPayment.setAmount(payment.getAmount());
        newPayment.setPaymentStatus("PAID");
        newPayment.setPaymentDate(new Date());

        Payment savedPayment = paymentService.savePayment(newPayment);
        return ResponseEntity.ok(savedPayment);
    }

    // Update already existing payment
    @PutMapping(path = "/payments/{id}")
    public ResponseEntity<Payment> updatePayment(@PathVariable int id, @RequestBody Payment payment) {
        Payment updatedPayment = paymentService.updatePayment(id, payment);
        return ResponseEntity.ok(updatedPayment);
    }

    // Delete a payment by ID
    @DeleteMapping(path = "/payments/{id}")
    public ResponseEntity<Void> deletePayment(@PathVariable int id) {
        paymentService.deletePayment(id);
        return ResponseEntity.noContent().build();
    }
}
