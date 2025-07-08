package com.hbs.payment_service.Service;

import com.hbs.payment_service.Data.Payment;
import com.hbs.payment_service.Data.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PaymentService {

    @Autowired
    private PaymentRepository paymentRepository;

    // Get all payments
    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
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
