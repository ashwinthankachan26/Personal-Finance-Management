package edu.neu.csye6200.service;

import edu.neu.csye6200.repository.TransactionRepository;


public class TransactionServiceFactory {

    private static TransactionServiceFactory instance;

    private TransactionServiceFactory() {
        // Private constructor to enforce singleton pattern
    }

    // Singleton instance getter
    public static TransactionServiceFactory getInstance() {
        if (instance == null) {
            instance = new TransactionServiceFactory();
        }
        return instance;
    }

    // Factory method to create TransactionService
    public TransactionService createTransactionService(TransactionRepository transactionRepository) {
        TransactionService transactionService = new TransactionService();
        // Use reflection or manual dependency injection to set the repository
        transactionService.setTransactionRepository(transactionRepository);
        return transactionService;
    }
}
