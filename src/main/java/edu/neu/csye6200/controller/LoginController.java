package edu.neu.csye6200.controller;

import edu.neu.csye6200.models.User;
import edu.neu.csye6200.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth") // Updated path to avoid conflict
public class LoginController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User user) {
        return userRepository.findByEmail(user.getEmail())
                .map(existingUser -> {
                    if (existingUser.getPassword().equals(user.getPassword())) {
                        // Return only the name and email fields
                        User responseUser = new User();
                        responseUser.setName(existingUser.getName());
                        responseUser.setEmail(existingUser.getEmail());
                        return ResponseEntity.ok(responseUser);
                    } else {
                        return ResponseEntity.status(401).body("Invalid password");
                    }
                })
                .orElse(ResponseEntity.status(404).body("User not found"));
    }
}
