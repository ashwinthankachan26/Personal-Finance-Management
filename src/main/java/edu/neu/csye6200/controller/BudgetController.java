package edu.neu.csye6200.controller;

import edu.neu.csye6200.models.Budget;
import edu.neu.csye6200.models.User;
import edu.neu.csye6200.repository.UserRepository;
import edu.neu.csye6200.service.BudgetService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/budgets")
public class BudgetController {

    @Autowired
    private BudgetService budgetService;

    @Autowired
    private UserRepository userRepository;

    // Add a new budget
    @PostMapping
    public ResponseEntity<?> addBudget(@RequestBody Map<String, Object> payload) {
        try {
            // Extract User ID from payload
            Integer userId = (Integer) ((Map<String, Object>) payload.get("user")).get("userId");
            User user = userRepository.findById(userId)
                    .orElseThrow(() -> new IllegalArgumentException("User not found"));

            // Create Budget object
            Budget budget = new Budget();
            budget.setUser(user);
            budget.setCategory((String) payload.get("category")); // Correct key
            budget.setLimitAmount(Double.valueOf(payload.get("limitAmount").toString())); // Correct key
            budget.setStartDate(LocalDate.parse((String) payload.get("startDate"))); // Correct key
            budget.setEndDate(LocalDate.parse((String) payload.get("endDate"))); // Correct key

            // Save and return the budget
            Budget savedBudget = budgetService.saveBudget(budget);
            return ResponseEntity.ok(savedBudget);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Invalid payload: " + e.getMessage());
        }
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
        if (budgets.isEmpty()) {
            return ResponseEntity.noContent().build();
        }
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

    // Update a budget by ID
    @PutMapping("/{id}")
    public ResponseEntity<?> updateBudget(@PathVariable Integer id, @RequestBody Map<String, Object> payload) {
        try {
            // Find the budget to update
            Budget existingBudget = budgetService.getBudgetById(id)
                    .orElseThrow(() -> new IllegalArgumentException("Budget not found"));

            // Update budget fields
            if (payload.containsKey("limitAmount")) {
                existingBudget.setLimitAmount(Double.valueOf(payload.get("limitAmount").toString()));
            }
            if (payload.containsKey("category")) {
                existingBudget.setCategory((String) payload.get("category"));
            }
            if (payload.containsKey("startDate")) {
                existingBudget.setStartDate(LocalDate.parse((String) payload.get("startDate")));
            }
            if (payload.containsKey("endDate")) {
                existingBudget.setEndDate(LocalDate.parse((String) payload.get("endDate")));
            }

            // Save the updated budget
            Budget updatedBudget = budgetService.saveBudget(existingBudget);
            return ResponseEntity.ok(updatedBudget);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error updating budget: " + e.getMessage());
        }
    }

}
