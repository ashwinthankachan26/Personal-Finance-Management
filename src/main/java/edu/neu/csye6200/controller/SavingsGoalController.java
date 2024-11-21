package edu.neu.csye6200.controller;

import edu.neu.csye6200.models.SavingsGoal;
import edu.neu.csye6200.service.SavingsGoalService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/savings-goals")
public class SavingsGoalController {

    @Autowired
    private SavingsGoalService savingsGoalService;

    // Add a new savings goal
    @PostMapping
    public ResponseEntity<SavingsGoal> addSavingsGoal(@RequestBody SavingsGoal savingsGoal) {
        SavingsGoal savedSavingsGoal = savingsGoalService.saveSavingsGoal(savingsGoal);
        return ResponseEntity.ok(savedSavingsGoal);
    }

    // Get a savings goal by ID
    @GetMapping("/{id}")
    public ResponseEntity<SavingsGoal> getSavingsGoalById(@PathVariable Integer id) {
        return savingsGoalService.getSavingsGoalById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Get all savings goals for a specific user
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<SavingsGoal>> getSavingsGoalsByUserId(@PathVariable Integer userId) {
        List<SavingsGoal> savingsGoals = savingsGoalService.getSavingsGoalsByUserId(userId);
        return ResponseEntity.ok(savingsGoals);
    }

    // Get unachieved savings goals for a specific user
    @GetMapping("/user/{userId}/unachieved")
    public ResponseEntity<List<SavingsGoal>> getUnachievedSavingsGoalsByUserId(@PathVariable Integer userId) {
        List<SavingsGoal> unachievedSavingsGoals = savingsGoalService.getUnachievedSavingsGoalsByUserId(userId);
        return ResponseEntity.ok(unachievedSavingsGoals);
    }

    // Get savings goals due before a certain date for a specific user
    @GetMapping("/user/{userId}/due-before")
    public ResponseEntity<List<SavingsGoal>> getSavingsGoalsByUserIdAndTargetDateBefore(
            @PathVariable Integer userId,
            @RequestParam LocalDate targetDate) {
        List<SavingsGoal> savingsGoals = savingsGoalService.getSavingsGoalsByUserIdAndTargetDateBefore(userId, targetDate);
        return ResponseEntity.ok(savingsGoals);
    }

    // Get all savings goals
    @GetMapping
    public ResponseEntity<List<SavingsGoal>> getAllSavingsGoals() {
        List<SavingsGoal> savingsGoals = savingsGoalService.getAllSavingsGoals();
        return ResponseEntity.ok(savingsGoals);
    }

    // Delete a savings goal by ID
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSavingsGoal(@PathVariable Integer id) {
        savingsGoalService.deleteSavingsGoalById(id);
        return ResponseEntity.noContent().build();
    }
}
