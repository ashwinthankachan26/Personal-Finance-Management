package edu.neu.csye6200.repository;

import edu.neu.csye6200.models.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Integer> {

    /**
     * Find a user by email.
     * @param email The email of the user.
     * @return An Optional containing the User if found, or empty if not found.
     */
    Optional<User> findByEmail(String email);

    /**
     * Check if a user exists by email.
     * @param email The email of the user.
     * @return true if the user exists, false otherwise.
     */
    boolean existsByEmail(String email);
}
