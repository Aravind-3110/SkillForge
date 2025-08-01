package com.skillforge.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "course")
public class Course {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String description;
    private String instructor;

    @Column(length = 2000) // Optional: allows longer text for course content
    private String content;

    private String youtubeLink;

    // Default constructor
    public Course() {}

    // Constructor with new fields
    public Course(String title, String description, String instructor, String content, String youtubeLink) {
        this.title = title;
        this.description = description;
        this.instructor = instructor;
        this.content = content;
        this.youtubeLink = youtubeLink;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getInstructor() { return instructor; }
    public void setInstructor(String instructor) { this.instructor = instructor; }

    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }

    public String getYoutubeLink() { return youtubeLink; }
    public void setYoutubeLink(String youtubeLink) { this.youtubeLink = youtubeLink; }
}
