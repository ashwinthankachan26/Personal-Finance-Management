package edu.neu.csye6200.service;

import edu.neu.csye6200.models.Budget;
import edu.neu.csye6200.repository.BudgetRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class BudgetService {

    @Autowired
    private BudgetRepository budgetRepository;

    // Add or update a budget
    public Budget saveBudget(Budget budget) {
        return budgetRepository.save(budget);
    }

    // Get a budget by ID
    public Optional<Budget> getBudgetById(Integer budgetId) {
        return budgetRepository.findById(budgetId);
    }

    // Get all budgets for a user
    public List<Budget> getBudgetsByUserId(Integer userId) {
        return budgetRepository.findByUser_UserId(userId);
    }

    // Get all budgets for a user within a date range
    public List<Budget> getBudgetsByUserIdAndDateRange(Integer userId, LocalDate startDate, LocalDate endDate) {
        return budgetRepository.findByUser_UserIdAndStartDateBetween(userId, startDate, endDate);
    }

    // Delete a budget by ID
    public void deleteBudgetById(Integer budgetId) {
        budgetRepository.deleteById(budgetId);
    }

    // Get all budgets
    public List<Budget> getAllBudgets() {
        return budgetRepository.findAll();
    }
}
