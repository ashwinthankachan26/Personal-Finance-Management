package edu.neu.csye6200.repository;

import edu.neu.csye6200.models.PaymentMethod;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PaymentMethodRepository extends JpaRepository<PaymentMethod, Integer> {

    /**
     * Find all payment methods for a specific user.
     * @param userId The ID of the user.
     * @return A list of payment methods for the user.
     */
    List<PaymentMethod> findByUser_UserId(Integer userId);

    /**
     * Find a payment method by its account number.
     * @param accountNumber The account number of the payment method.
     * @return The payment method with the given account number.
     */
    PaymentMethod findByAccountNumber(String accountNumber);
}
