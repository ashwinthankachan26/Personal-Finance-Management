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

    // Factory method with switch case
    public Object createService(String serviceType, TransactionRepository transactionRepository) {
        switch (serviceType.toLowerCase()) {
            case "incomeservice":
                IncomeService incomeService = new IncomeService();
                incomeService.setTransactionRepository(transactionRepository);
                return incomeService;

            case "expenseservice":
                ExpenseService expenseService = new ExpenseService();
                expenseService.setTransactionRepository(transactionRepository);
                return expenseService;

            default:
                throw new IllegalArgumentException("Invalid service type: " + serviceType);
        }
    }
}
