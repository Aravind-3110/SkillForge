import React, { useEffect, useState } from "react";
import axios from "axios";
import './Dashboard.css';

const Dashboard = () => {
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [progress, setProgress] = useState({});
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (user?.id) {
      const fetchEnrolledCourses = () => {
        axios
          .get(`http://localhost:8080/api/users/${user.id}/enrolled-courses`)
          .then((res) => {
            setEnrolledCourses(res.data);
            const updatedProgress = {};
            res.data.forEach((course) => {
              updatedProgress[course.id] = course.progress || 0;
            });
            setProgress(updatedProgress);
          })
          .catch((err) => console.error(err));
      };

      fetchEnrolledCourses();

      const intervalId = setInterval(fetchEnrolledCourses, 5000); // refresh every 5 sec
      return () => clearInterval(intervalId); // cleanup on unmount
    }
  }, [user?.id]);

  const handleProgressChange = (courseId, value) => {
    setProgress((prev) => ({ ...prev, [courseId]: value }));
  };

  const handleSaveProgress = (courseId) => {
    const newProgress = progress[courseId];
    axios
      .put(`http://localhost:8080/api/progress/${user.id}/${courseId}`, {
        percentage: newProgress,
      })
      .then(() => alert("Progress saved!"))
      .catch((err) => console.error(err));
  };

  if (!user) {
    return (
      <div className="dashboard-container">
        <h2 className="dashboard-title">
          Please login to view your dashboard.
        </h2>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">
        🎓 Welcome, {user?.username || "Guest"}!
      </h2>
      <h3 className="dashboard-subtitle">Your Enrolled Courses</h3>
      {enrolledCourses.length === 0 ? (
        <p className="dashboard-text">No courses enrolled yet.</p>
      ) : (
        enrolledCourses.map((course) => {
          const currentProgress = progress[course.id] || 0;
          const status =
            currentProgress === 100 ? "✅ Completed" : "📖 In Progress";

          return (
            <div key={course.id} className="course-box">
              <h3 className="course-title">{course.title}</h3>
              <p>
                <strong>Instructor:</strong> {course.instructor}
              </p>
              <p>{course.description}</p>

              <div className="progress-container">
                <p className="progress-label">
                  Progress: {currentProgress}%
                </p>
                <p className="progress-status">
                  Status: <strong>{status}</strong>
                </p>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={currentProgress}
                  onChange={(e) =>
                    handleProgressChange(course.id, parseInt(e.target.value))
                  }
                />
                <button
                  className="save-btn"
                  onClick={() => handleSaveProgress(course.id)}
                >
                  Save
                </button>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

export default Dashboard;
