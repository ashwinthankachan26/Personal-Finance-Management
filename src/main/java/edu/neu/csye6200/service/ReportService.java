package edu.neu.csye6200.service;

import edu.neu.csye6200.models.Report;
import edu.neu.csye6200.repository.ReportRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class ReportService {

    @Autowired
    private ReportRepository reportRepository;

    // Add or update a report
    public Report saveReport(Report report) {
        return reportRepository.save(report);
    }

    // Get a report by ID
    public Optional<Report> getReportById(Integer reportId) {
        return reportRepository.findById(reportId);
    }

    // Get all reports for a user
    public List<Report> getReportsByUserId(Integer userId) {
        return reportRepository.findByUser_UserId(userId);
    }

    // Get all reports for a user by report type
    public List<Report> getReportsByUserIdAndReportType(Integer userId, String reportType) {
        return reportRepository.findByUser_UserIdAndReportType(userId, reportType);
    }

    // Get all reports generated within a date range
    public List<Report> getReportsByDateRange(LocalDate startDate, LocalDate endDate) {
        return reportRepository.findByGeneratedDateBetween(startDate, endDate);
    }

    // Delete a report by ID
    public void deleteReportById(Integer reportId) {
        reportRepository.deleteById(reportId);
    }

    // Get all reports
    public List<Report> getAllReports() {
        return reportRepository.findAll();
    }
}
