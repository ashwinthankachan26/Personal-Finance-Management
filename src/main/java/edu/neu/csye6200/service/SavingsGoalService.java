package edu.neu.csye6200.service;

import edu.neu.csye6200.models.SavingsGoal;
import edu.neu.csye6200.repository.SavingsGoalRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class SavingsGoalService {

    @Autowired
    private SavingsGoalRepository savingsGoalRepository;

    // Add or update a savings goal
    public SavingsGoal saveSavingsGoal(SavingsGoal savingsGoal) {
        return savingsGoalRepository.save(savingsGoal);
    }

    // Get a savings goal by ID
    public Optional<SavingsGoal> getSavingsGoalById(Integer savingsGoalId) {
        return savingsGoalRepository.findById(savingsGoalId);
    }

    // Get all savings goals for a user
    public List<SavingsGoal> getSavingsGoalsByUserId(Integer userId) {
        return savingsGoalRepository.findByUser_UserId(userId);
    }

    // Get unachieved savings goals for a user
    public List<SavingsGoal> getUnachievedSavingsGoalsByUserId(Integer userId) {
        return savingsGoalRepository.findByUser_UserIdAndCurrentAmountLessThan(userId, Double.MAX_VALUE);
    }

    // Get savings goals due before a certain date for a user
    public List<SavingsGoal> getSavingsGoalsByUserIdAndTargetDateBefore(Integer userId, LocalDate targetDate) {
        return savingsGoalRepository.findByUser_UserIdAndTargetDateBefore(userId, targetDate);
    }

    // Delete a savings goal by ID
    public void deleteSavingsGoalById(Integer savingsGoalId) {
        savingsGoalRepository.deleteById(savingsGoalId);
    }

    // Get all savings goals
    public List<SavingsGoal> getAllSavingsGoals() {
        return savingsGoalRepository.findAll();
    }
}
