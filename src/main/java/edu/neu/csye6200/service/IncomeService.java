package edu.neu.csye6200.service;

import edu.neu.csye6200.models.Transaction;
import edu.neu.csye6200.repository.TransactionRepository;

public class IncomeService {

    private TransactionRepository transactionRepository;

    public void setTransactionRepository(TransactionRepository transactionRepository) {
        this.transactionRepository = transactionRepository;
    }

    public void addIncome(Transaction transaction) {
        System.out.println("Income added: " + transaction.getDescription() + " - $" + transaction.getAmount());
        transactionRepository.save(transaction);
    }
}

