package com.skillforge.backend.controller;

import com.skillforge.backend.model.LearningPath;
import com.skillforge.backend.repository.LearningPathRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/paths")
@CrossOrigin(origins = "*")
public class LearningPathController {

    @Autowired
    private LearningPathRepository learningPathRepository;

    @PostMapping("/add")
    public LearningPath addPath(@RequestBody LearningPath path) {
        return learningPathRepository.save(path);
    }

    @GetMapping
    public List<LearningPath> getAllPaths() {
        return learningPathRepository.findAll();
    }
}
