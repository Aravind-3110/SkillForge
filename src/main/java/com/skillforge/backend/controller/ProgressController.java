package com.skillforge.backend.controller;

import com.skillforge.backend.model.Progress;
import com.skillforge.backend.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/progress")
@CrossOrigin(origins = "http://localhost:3000")
public class ProgressController {

    @Autowired
    private UserService userService;

    @GetMapping("/{userId}")
    public ResponseEntity<List<Progress>> getUserProgress(@PathVariable Long userId) {
        List<Progress> progressList = userService.getUserProgress(userId);
        return ResponseEntity.ok(progressList);
    }

    @PutMapping("/{userId}/{courseId}")
    public ResponseEntity<String> updateProgress(@PathVariable Long userId,
                                                 @PathVariable Long courseId,
                                                 @RequestParam int percent) {
        boolean updated = userService.updateProgress(userId, courseId, percent);
        return updated ? ResponseEntity.ok("Progress updated")
                       : ResponseEntity.badRequest().body("Failed to update progress");
    }
}
