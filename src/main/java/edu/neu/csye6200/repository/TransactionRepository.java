package edu.neu.csye6200.repository;

import edu.neu.csye6200.models.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, Integer> {

    /**
     * Find all transactions for a specific user.
     * @param userId The ID of the user.
     * @return A list of transactions for the user.
     */
    List<Transaction> findByUser_UserId(Integer userId);

    List<Transaction> findByType(String type);

    /**
     * Find all transactions for a specific user within a date range.
     * @param userId The ID of the user.
     * @param startDate The start date of the range.
     * @param endDate The end date of the range.
     * @return A list of transactions within the date range for the user.
     */
    List<Transaction> findByUser_UserIdAndDateBetween(Integer userId, LocalDate startDate, LocalDate endDate);
}
