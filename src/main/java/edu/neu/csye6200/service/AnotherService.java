package edu.neu.csye6200.service;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class AnotherService {

    // Method to retrieve some sample data
    public List<String> getSampleData() {
        List<String> sampleData = new ArrayList<>();
        sampleData.add("Sample Item 1");
        sampleData.add("Sample Item 2");
        sampleData.add("Sample Item 3");
        return sampleData;
    }

    // Method to perform a specific operation
    public String performOperation(String input) {
        return "Processed: " + input;
    }
}
