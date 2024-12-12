package edu.neu.csye6200.controller;

import edu.neu.csye6200.models.Transaction;
import edu.neu.csye6200.models.User;
import edu.neu.csye6200.repository.TransactionRepository;
import edu.neu.csye6200.repository.UserRepository;
import edu.neu.csye6200.service.ExpenseService;
import edu.neu.csye6200.service.IncomeService;
import edu.neu.csye6200.service.TransactionService;
import edu.neu.csye6200.service.TransactionServiceFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/transactions")
public class TransactionController {

    @Autowired
    private TransactionService transactionService;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private TransactionRepository transactionRepository;

    // Add a new transaction
    @PostMapping
    public ResponseEntity<String> addTransaction(@RequestBody Transaction transaction) {
        try {

            System.out.println("Received Transaction: " + transaction);
            System.out.println("Date Field: " + transaction.getDate());
            System.out.println("User ID: " + (transaction.getUser() != null ? transaction.getUser().getUserId() : "null"));
            User user = userRepository.findById(transaction.getUser().getUserId())
                    .orElseThrow(() -> new IllegalArgumentException("User not found"));

            transaction.setUser(user);

            String type = transaction.getType();
            TransactionServiceFactory factory = TransactionServiceFactory.getInstance();

            if ("Credit".equalsIgnoreCase(type) ) {
                IncomeService incomeService = (IncomeService) factory.createService("creditService", transactionRepository);
                incomeService.addIncome(transaction);
            } else if ("Debit".equalsIgnoreCase(type)) {
                ExpenseService expenseService = (ExpenseService) factory.createService("debitService", transactionRepository);
                expenseService.addExpense(transaction);
            } else {
                throw new IllegalArgumentException("Invalid transaction type: " + type);
            }

            return ResponseEntity.ok("Transaction saved successfully");
        } catch (IllegalArgumentException e) {
            System.err.println("Validation Error: " + e.getMessage());
            return ResponseEntity.badRequest().body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(500).body("An error occurred while processing the transaction: " + e.getMessage());
        }
    }

    // Get a transaction by ID
    @GetMapping("/{id}")
    public ResponseEntity<Transaction> getTransactionById(@PathVariable Integer id) {
        return transactionService.getTransactionById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Get all transactions for a specific user
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Transaction>> getTransactionsByUserId(@PathVariable Integer userId) {
        List<Transaction> transactions = transactionService.getTransactionsByUserId(userId);
        return ResponseEntity.ok(transactions);
    }

    // Get transactions for a user within a date range
    @GetMapping("/user/{userId}/date-range")
    public ResponseEntity<List<Transaction>> getTransactionsByUserIdAndDateRange(
            @PathVariable Integer userId,
            @RequestParam LocalDate startDate,
            @RequestParam LocalDate endDate) {
        List<Transaction> transactions = transactionService.getTransactionsByUserIdAndDateRange(userId, startDate, endDate);
        return ResponseEntity.ok(transactions);
    }

    // Get all transactions
    @GetMapping
    public ResponseEntity<List<Transaction>> getAllTransactions() {
        List<Transaction> transactions = transactionService.getAllTransactions();
        return ResponseEntity.ok(transactions);
    }

    // Delete a transaction by ID
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteTransaction(@PathVariable Integer id) {
        try {
            transactionService.deleteTransactionById(id);
            return ResponseEntity.ok("Transaction deleted successfully.");
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(404).body("Transaction not found with ID: " + id);
        } catch (Exception e) {
            return ResponseEntity.status(500).body("An error occurred while deleting the transaction: " + e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<String> updateTransaction(
            @PathVariable Integer id, @RequestBody Transaction updatedTransaction) {
        try {
            transactionService.updateTransaction(id, updatedTransaction);
            return ResponseEntity.ok("Transaction updated successfully.");
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(404).body("Transaction not found with ID: " + id);
        } catch (Exception e) {
            return ResponseEntity.status(500).body("An error occurred while updating the transaction.");
        }
    }
}
