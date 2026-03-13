import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL, // http://localhost:3000
  // baseURL: "http://localhost:3000", // http://localhost:3000
  withCredentials: true,
});

// ========================= AUTH USER =========================

export const registerUser = (data) => API.post("/api/auth/register", data); // done

export const loginUser = (data) => API.post("/api/auth/login", data); // done

export const logoutUser = () => API.get("/api/auth/logout"); // done

export const getMe = () => API.get("/api/auth/get-me"); // done

// ========================= COURSES =========================

export const getAllCourses = () => API.get("/api/courses"); // done

export const getCourseById = (id) => API.get(`/api/courses/${id}`); // done

export const createCourse = (data) => API.post("/api/courses/create", data); //done

export const updateCourse = (id, data) => API.put(`/api/courses/${id}`, data); //done

export const deleteCourse = (id) => API.delete(`/api/courses/${id}`); // done

// ========================= ENROLLMENT =========================

export const enrollInCourse = (data) => API.post("/api/courses/enroll", data); // done

// done
export const getStudentEnrolledCourses = () =>
  API.get("/api/courses/enroll/enrolled");

export const checkIsEnrolled = (id, data) =>
  API.get(`/api/courses/enroll/${id}`, data);
