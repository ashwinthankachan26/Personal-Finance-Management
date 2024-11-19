package edu.neu.csye6200.controller;

import edu.neu.csye6200.models.Budget;
import edu.neu.csye6200.service.BudgetService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/budgets")
public class BudgetController {

    @Autowired
    private BudgetService budgetService;

    // Add a new budget
    @PostMapping
    public ResponseEntity<Budget> addBudget(@RequestBody Budget budget) {
        Budget savedBudget = budgetService.saveBudget(budget);
        return ResponseEntity.ok(savedBudget);
    }

    // Get a budget by ID
    @GetMapping("/{id}")
    public ResponseEntity<Budget> getBudgetById(@PathVariable Integer id) {
        return budgetService.getBudgetById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Get all budgets for a specific user
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Budget>> getBudgetsByUserId(@PathVariable Integer userId) {
        List<Budget> budgets = budgetService.getBudgetsByUserId(userId);
        return ResponseEntity.ok(budgets);
    }

    // Get budgets for a user within a date range
    @GetMapping("/user/{userId}/date-range")
    public ResponseEntity<List<Budget>> getBudgetsByUserIdAndDateRange(
            @PathVariable Integer userId,
            @RequestParam LocalDate startDate,
            @RequestParam LocalDate endDate) {
        List<Budget> budgets = budgetService.getBudgetsByUserIdAndDateRange(userId, startDate, endDate);
        return ResponseEntity.ok(budgets);
    }

    // Get all budgets
    @GetMapping
    public ResponseEntity<List<Budget>> getAllBudgets() {
        List<Budget> budgets = budgetService.getAllBudgets();
        return ResponseEntity.ok(budgets);
    }

    // Delete a budget by ID
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBudget(@PathVariable Integer id) {
        budgetService.deleteBudgetById(id);
        return ResponseEntity.noContent().build();
    }
}
