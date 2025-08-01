import axios from "axios";

// Base API configuration
const api = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
});

//
// Course-related APIs
//
export const getCourses = () => api.get("/courses");
export const getCourseById = (id) => api.get(`/courses/${id}`);
export const addCourse = (course) => api.post("/courses", course);
export const deleteCourse = (id) => api.delete(`/courses/${id}`);
// Note: updateCourse should be enabled only if your backend supports PUT/PATCH
export const updateCourse = (id, course) => api.put(`/courses/${id}`, course);

//
// User-related APIs
//
export const createUser = (user) => api.post("/users", user);
export const getAllUsers = () => api.get("/users");
export const getUserById = (id) => api.get(`/users/${id}`);

export const getProgress = (userId) =>
  api.get(`/progress/${userId}`);

export const updateProgress = (userId, courseId, percent) =>
  api.put(`/progress/${userId}/${courseId}?percent=${percent}`);
export const enrollUserInCourse = (userId, courseId) =>
  api.post(`/users/${userId}/enroll/${courseId}`);

export const getEnrolledCourses = (userId) =>
  api.get(`/users/${userId}/enrolled-courses`);

export default api;
