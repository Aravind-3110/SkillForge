package com.skillforge.backend.service;

import com.skillforge.backend.model.Course;
import com.skillforge.backend.model.Progress;
import com.skillforge.backend.model.User;
import com.skillforge.backend.repository.CourseRepository;
import com.skillforge.backend.repository.UserRepository;
import com.skillforge.backend.repository.ProgressRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private ProgressRepository progressRepository;

    // ✅ Create new user
    public User createUser(User user) {
        return userRepository.save(user);
    }

    // ✅ Get all users
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    // ✅ Get user by ID
    public User getUserById(Long id) {
        return userRepository.findById(id).orElse(null);
    }

    // ✅ Get enrolled courses for a user
    public List<Course> getEnrolledCourses(Long userId) {
        return userRepository.findById(userId)
                .map(User::getEnrolledCourses)
                .orElse(Collections.emptyList());
    }

  public String enrollUserInCourse(Long userId, Long courseId) {
    User user = userRepository.findById(userId).orElse(null);
    Course course = courseRepository.findById(courseId).orElse(null);

    if (user == null || course == null) {
        return "❌ User or Course not found.";
    }

    if (user.getEnrolledCourses().contains(course)) {
        return "⚠️ Already enrolled in this course.";
    }

    user.getEnrolledCourses().add(course);
    userRepository.save(user);

    // Optional: Track progress
    Progress progress = new Progress();
    progress.setUser(user);
    progress.setCourse(course);
    progress.setCompletionPercentage(0);
    progressRepository.save(progress);

    return "✅ Enrolled successfully!";
}

    // ✅ Get user progress
    public List<Progress> getUserProgress(Long userId) {
        return userRepository.findById(userId)
                .map(progressRepository::findByUser)
                .orElse(Collections.emptyList());
    }

    // ✅ Update progress
    public boolean updateProgress(Long userId, Long courseId, int newPercentage) {
        Optional<User> userOptional = userRepository.findById(userId);
        Optional<Course> courseOptional = courseRepository.findById(courseId);

        if (userOptional.isEmpty() || courseOptional.isEmpty()) return false;

        Optional<Progress> progressOpt = progressRepository.findByUserAndCourse(userOptional.get(), courseOptional.get());

        if (progressOpt.isPresent()) {
            Progress progress = progressOpt.get();
            progress.setCompletionPercentage(newPercentage);
            progressRepository.save(progress);
            return true;
        }

        return false;
    }

    // ✅ Login logic
    public Optional<User> findByUsername(String username) {
        return userRepository.findByUsername(username);
    }
}
