package edu.neu.csye6200.repository;

import edu.neu.csye6200.models.Budget;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface BudgetRepository extends JpaRepository<Budget, Integer> {

    /**
     * Find all budgets for a specific user.
     * @param userId The ID of the user.
     * @return A list of budgets for the user.
     */
    List<Budget> findByUser_UserId(Integer userId);

    /**
     * Find all budgets for a specific user within a date range.
     * @param userId The ID of the user.
     * @param startDate The start date of the range.
     * @param endDate The end date of the range.
     * @return A list of budgets within the date range for the user.
     */
    List<Budget> findByUser_UserIdAndStartDateBetween(Integer userId, LocalDate startDate, LocalDate endDate);
}
