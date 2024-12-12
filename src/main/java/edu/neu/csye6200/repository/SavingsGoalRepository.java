package edu.neu.csye6200.repository;

import edu.neu.csye6200.models.SavingsGoal;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface SavingsGoalRepository extends JpaRepository<SavingsGoal, Integer> {

    /**
     * Find all savings goals for a specific user.
     * @param userId The ID of the user.
     * @return A list of savings goals for the user.
     */
    List<SavingsGoal> findByUser_UserId(Integer userId);

    /**
     * Find all savings goals for a user that have not been achieved (currentAmount < targetAmount).
     * @param userId The ID of the user.
     * @param targetAmount The target amount to compare against.
     * @return A list of unachieved savings goals for the user.
     */
    List<SavingsGoal> findByUser_UserIdAndCurrentAmountLessThan(Integer userId, Double targetAmount);

    /**
     * Find savings goals for a specific user that are due before a target date.
     * @param userId The ID of the user.
     * @param targetDate The target date.
     * @return A list of savings goals due before the target date.
     */
    List<SavingsGoal> findByUser_UserIdAndTargetDateBefore(Integer userId, LocalDate targetDate);
}
