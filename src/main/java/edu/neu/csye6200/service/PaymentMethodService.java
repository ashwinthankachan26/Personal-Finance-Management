package edu.neu.csye6200.service;

import edu.neu.csye6200.models.PaymentMethod;
import edu.neu.csye6200.repository.PaymentMethodRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PaymentMethodService {

    @Autowired
    private PaymentMethodRepository paymentMethodRepository;

    // Add or update a payment method
    public PaymentMethod savePaymentMethod(PaymentMethod paymentMethod) {
        return paymentMethodRepository.save(paymentMethod);
    }

    // Get a payment method by ID
    public Optional<PaymentMethod> getPaymentMethodById(Integer paymentMethodId) {
        return paymentMethodRepository.findById(paymentMethodId);
    }

    // Get all payment methods for a user
    public List<PaymentMethod> getPaymentMethodsByUserId(Integer userId) {
        return paymentMethodRepository.findByUser_UserId(userId);
    }

    // Get a payment method by account number
    public PaymentMethod getPaymentMethodByAccountNumber(String accountNumber) {
        return paymentMethodRepository.findByAccountNumber(accountNumber);
    }

    // Delete a payment method by ID
    public void deletePaymentMethodById(Integer paymentMethodId) {
        paymentMethodRepository.deleteById(paymentMethodId);
    }

    // Get all payment methods
    public List<PaymentMethod> getAllPaymentMethods() {
        return paymentMethodRepository.findAll();
    }
}
