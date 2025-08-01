import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Courses.css';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [enrolledCourseIds, setEnrolledCourseIds] = useState([]);
  const userId = localStorage.getItem('userId');
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:8080/api/courses')
      .then(response => setCourses(response.data))
      .catch(error => console.error('Error fetching courses:', error));

    if (userId) {
      axios.get(`http://localhost:8080/api/users/${userId}`)
        .then(res => {
          const enrolledCourses = res.data.enrolledCourses || [];
          const enrolledIds = enrolledCourses.map(course => course.id);
          setEnrolledCourseIds(enrolledIds);
        })
        .catch(error => console.error('Error fetching user data:', error));
    }
  }, [userId]);

  const handleEnroll = (courseId) => {
    if (!userId) {
      alert("Please log in to enroll in a course.");
      return;
    }

    axios.post(`http://localhost:8080/api/users/${userId}/enroll/${courseId}`)
      .then(() => {
        alert('✅ Enrolled successfully!');
        setEnrolledCourseIds([...enrolledCourseIds, courseId]);
      })
      .catch(error => console.error('Error enrolling:', error));
  };

  const handleViewDetails = (courseId) => {
    navigate(`/courses/${courseId}`);
  };

  return (
    <div className="courses-container">
      <h1 className="courses-heading">📘 Available Courses</h1>
      <div className="courses-grid">
        {courses.map((course) => (
          <div key={course.id} className="course-card">
            <h2 className="course-title">{course.title}</h2>
            <p><strong>Instructor:</strong> {course.instructor}</p>
            <p>{course.description}</p>
            <div className="course-buttons">
              {enrolledCourseIds.includes(course.id) ? (
                <button className="enrolled-button">✅ Enrolled</button>
              ) : (
                <button className="enroll-button" onClick={() => handleEnroll(course.id)}>Enroll</button>
              )}
              <button className="view-button" onClick={() => handleViewDetails(course.id)}>
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;
