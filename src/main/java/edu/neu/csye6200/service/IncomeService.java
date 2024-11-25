package edu.neu.csye6200.service;

import edu.neu.csye6200.repository.TransactionRepository;

public class IncomeService {

    private TransactionRepository transactionRepository;

    public void setTransactionRepository(TransactionRepository transactionRepository) {
        this.transactionRepository = transactionRepository;
    }

    // Example method to add income
    public void addIncome(String description, double amount) {
        System.out.println("Income added: " + description + " - $" + amount);
        // Add logic to interact with TransactionRepository to save income
    }
}
