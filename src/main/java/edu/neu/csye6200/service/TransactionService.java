package edu.neu.csye6200.service;

import edu.neu.csye6200.models.Transaction;
import edu.neu.csye6200.repository.TransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class TransactionService {

    @Autowired
    private TransactionRepository transactionRepository;

    // Setter for TransactionRepository (for manual injection)
    @Autowired
    public void setTransactionRepository(TransactionRepository transactionRepository) {
        this.transactionRepository = transactionRepository;
    }

    // Add a new transaction
    public Transaction saveTransaction(Transaction transaction) {
        return transactionRepository.save(transaction);
    }

    // Get a transaction by ID
    public Optional<Transaction> getTransactionById(Integer transactionId) {
        return transactionRepository.findById(transactionId);
    }

    // Get all transactions for a user
    public List<Transaction> getTransactionsByUserId(Integer userId) {
        return transactionRepository.findByUser_UserId(userId);
    }

    // Get all transactions for a user within a date range
    public List<Transaction> getTransactionsByUserIdAndDateRange(Integer userId, LocalDate startDate, LocalDate endDate) {
        return transactionRepository.findByUser_UserIdAndDateBetween(userId, startDate, endDate);
    }

    // Delete a transaction by ID
    public void deleteTransactionById(Integer transactionId) {
        transactionRepository.deleteById(transactionId);
    }

    // Get all transactions
    public List<Transaction> getAllTransactions() {
        return transactionRepository.findAll();
    }
}
