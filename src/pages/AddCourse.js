import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddCourse() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    instructor: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/api/courses", formData);
      alert("Course added successfully ✅");
      navigate("/courses"); 
    } catch (err) {
      console.error("Failed to add course ❌", err);
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h2 className="text-center text-success mb-4">➕ Add New Course</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Course Title</label>
            <input
              type="text"
              className="form-control"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="e.g., Full Stack Java"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea
              className="form-control"
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              placeholder="e.g., Covers Java, Spring Boot, MySQL, React"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Instructor</label>
            <input
              type="text"
              className="form-control"
              name="instructor"
              value={formData.instructor}
              onChange={handleChange}
              required
              placeholder="e.g., Mrs Aadhyaa"
            />
          </div>

          <div className="text-center">
            <button type="submit" className="btn btn-primary">
              Add Course
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddCourse;
