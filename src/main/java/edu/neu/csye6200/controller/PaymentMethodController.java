package edu.neu.csye6200.controller;

import edu.neu.csye6200.models.PaymentMethod;
import edu.neu.csye6200.service.PaymentMethodService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/payment-methods")
public class PaymentMethodController {

    @Autowired
    private PaymentMethodService paymentMethodService;

    // Add a new payment method
    @PostMapping
    public ResponseEntity<PaymentMethod> addPaymentMethod(@RequestBody PaymentMethod paymentMethod) {
        PaymentMethod savedPaymentMethod = paymentMethodService.savePaymentMethod(paymentMethod);
        return ResponseEntity.ok(savedPaymentMethod);
    }

    // Get a payment method by ID
    @GetMapping("/{id}")
    public ResponseEntity<PaymentMethod> getPaymentMethodById(@PathVariable Integer id) {
        return paymentMethodService.getPaymentMethodById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Get all payment methods for a specific user
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<PaymentMethod>> getPaymentMethodsByUserId(@PathVariable Integer userId) {
        List<PaymentMethod> paymentMethods = paymentMethodService.getPaymentMethodsByUserId(userId);
        return ResponseEntity.ok(paymentMethods);
    }

    // Get a payment method by account number
    @GetMapping("/account/{accountNumber}")
    public ResponseEntity<PaymentMethod> getPaymentMethodByAccountNumber(@PathVariable String accountNumber) {
        PaymentMethod paymentMethod = paymentMethodService.getPaymentMethodByAccountNumber(accountNumber);
        if (paymentMethod != null) {
            return ResponseEntity.ok(paymentMethod);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    // Get all payment methods
    @GetMapping
    public ResponseEntity<List<PaymentMethod>> getAllPaymentMethods() {
        List<PaymentMethod> paymentMethods = paymentMethodService.getAllPaymentMethods();
        return ResponseEntity.ok(paymentMethods);
    }

    // Delete a payment method by ID
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePaymentMethod(@PathVariable Integer id) {
        paymentMethodService.deletePaymentMethodById(id);
        return ResponseEntity.noContent().build();
    }
}
