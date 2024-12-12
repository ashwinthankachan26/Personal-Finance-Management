package edu.neu.csye6200.controller;

import edu.neu.csye6200.models.User;
import edu.neu.csye6200.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/users") // Base path for user-related operations
public class UserController {

    @Autowired
    private UserService userService;

    // Add a new user
    @PostMapping
    public ResponseEntity<User> addUser(@RequestBody User user) {
        User savedUser = userService.saveUser(user);
        return ResponseEntity.ok(savedUser);
    }

    // Get user by ID
    @GetMapping("/{id}")
    public ResponseEntity<User> getUserById(@PathVariable Integer id) {
        return userService.findUserById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Get all users
    @GetMapping
    public ResponseEntity<List<User>> getAllUsers() {
        List<User> users = userService.getAllUsers();
        return ResponseEntity.ok(users);
    }

    // Delete user by ID
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Integer id) {
        userService.deleteUserById(id);
        return ResponseEntity.noContent().build();
    }
}



    // Test adding a sample user and printing it to console
//    @GetMapping("/testAddUser")
//    public ResponseEntity<String> testAddUser() {
//        // Create a sample user
//        User testUser = new User();
//        testUser.setName("Test User 2");
//        testUser.setEmail("testuse2r@example.com");
//        testUser.setPassword("password1234");
//
//        // Save the user to the database
//        User savedUser = userService.saveUser(testUser);
//
//        // Print the saved user to the console
//        System.out.println("Saved User: " + savedUser);
//
//        // Return a response to indicate success
//        return ResponseEntity.ok("User added successfully. Check the console for details.");
//    }
