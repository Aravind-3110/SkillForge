package com.skillforge.backend.repository;

import com.skillforge.backend.model.Progress;
import com.skillforge.backend.model.User;
import com.skillforge.backend.model.Course;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.List;

public interface ProgressRepository extends JpaRepository<Progress, Long> {
    Optional<Progress> findByUserAndCourse(User user, Course course);
    List<Progress> findByUser(User user);
}
