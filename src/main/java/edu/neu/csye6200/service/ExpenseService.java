package edu.neu.csye6200.service;

import edu.neu.csye6200.repository.TransactionRepository;

public class ExpenseService {

    private TransactionRepository transactionRepository;

    public void setTransactionRepository(TransactionRepository transactionRepository) {
        this.transactionRepository = transactionRepository;
    }

    // Example method to add expense
    public void addExpense(String description, double amount) {
        System.out.println("Expense added: " + description + " - $" + amount);
        // Add logic to interact with TransactionRepository to save expense
    }
}
