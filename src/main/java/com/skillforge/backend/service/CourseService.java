package com.skillforge.backend.service;

import com.skillforge.backend.model.Course;
import com.skillforge.backend.repository.CourseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CourseService {

    @Autowired
    private CourseRepository courseRepository;

    // Get all courses
    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    // Save course with duplicate title check
    public Course saveCourse(Course course) {
    Optional<Course> existing = courseRepository.findByTitle(course.getTitle());
    
    if (existing.isPresent() && !existing.get().getId().equals(course.getId())) {
        throw new RuntimeException("Course with this title already exists: " + course.getTitle());
    }

    return courseRepository.save(course);
}

    // Get course by ID
    public Course getCourseById(Long id) {
        return courseRepository.findById(id).orElse(null);
    }

    // Delete course by ID
    public void deleteCourse(Long id) {
        courseRepository.deleteById(id);
    }
}
