package edu.neu.csye6200.repository;

import edu.neu.csye6200.models.Report;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface ReportRepository extends JpaRepository<Report, Integer> {

    /**
     * Find all reports for a specific user.
     * @param userId The ID of the user.
     * @return A list of reports for the user.
     */
    List<Report> findByUser_UserId(Integer userId);

    /**
     * Find all reports for a specific user and report type.
     * @param userId The ID of the user.
     * @param reportType The type of the report.
     * @return A list of reports matching the criteria.
     */
    List<Report> findByUser_UserIdAndReportType(Integer userId, String reportType);

    /**
     * Find all reports generated within a date range.
     * @param startDate The start date of the range.
     * @param endDate The end date of the range.
     * @return A list of reports generated within the date range.
     */
    List<Report> findByGeneratedDateBetween(LocalDate startDate, LocalDate endDate);
}
