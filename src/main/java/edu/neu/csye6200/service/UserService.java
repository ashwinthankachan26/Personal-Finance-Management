package edu.neu.csye6200.service;

import edu.neu.csye6200.models.User;
import edu.neu.csye6200.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    // Insert or Update User
    public User saveUser(User user) {
        return userRepository.save(user);
    }

    // Find User by ID
    public Optional<User> findUserById(Integer id) {
        return userRepository.findById(id);
    }

    // Find User by Email
    public Optional<User> findUserByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    // Check if User Exists by Email
    public boolean existsByEmail(String email) {
        return userRepository.existsByEmail(email);
    }

    // Delete User by ID
    public void deleteUserById(Integer id) {
        userRepository.deleteById(id);
    }

    // View All Users
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }
}
