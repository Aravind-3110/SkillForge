package com.skillforge.backend.controller;
import com.skillforge.backend.model.Course;
import com.skillforge.backend.model.User;
import com.skillforge.backend.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {

    @Autowired
    private UserService userService;
    @PostMapping
    public ResponseEntity<User> createUser(@RequestBody User user) {
        User createdUser = userService.createUser(user);
        return new ResponseEntity<>(createdUser, HttpStatus.CREATED);
    }
    
    @GetMapping
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }
    @GetMapping("/{id}")
    public ResponseEntity<User> getUserById(@PathVariable Long id) {
        User user = userService.getUserById(id);
        return user != null ? ResponseEntity.ok(user) : ResponseEntity.notFound().build();
    }
    @GetMapping("/{id}/enrolled-courses")
    public ResponseEntity<List<Course>> getEnrolledCourses(@PathVariable Long id) {
        List<Course> enrolledCourses = userService.getEnrolledCourses(id);
        return ResponseEntity.ok(enrolledCourses);
    }

    @PostMapping("/login")
public ResponseEntity<?> loginUser(@RequestBody User user) {
    Optional<User> foundUser = userService.findByUsername(user.getUsername());

    if (foundUser.isPresent() && foundUser.get().getPassword().equals(user.getPassword())) {
        return ResponseEntity.ok(foundUser.get());
    } else {
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
    }
}
    @PostMapping("/{userId}/enroll/{courseId}")
public ResponseEntity<String> enrollInCourse(
        @PathVariable Long userId,
        @PathVariable Long courseId) {

    String result = userService.enrollUserInCourse(userId, courseId);

    if (result.equals("✅ Enrolled successfully!")) {
        return ResponseEntity.ok(result);
    } else {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(result);
    }
}
}
