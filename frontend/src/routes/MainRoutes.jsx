import React from "react";
import { Route, Routes } from "react-router-dom";
import GetAllCourses from "../components/GetAllCourses";
import GetCourseById from "../components/GetCourseById";
import Login from "../pages/Login";
import Logout from "../pages/Logout";
import Register from "../pages/Register";
import AdminDashboard from "../pages/AdminDashboard";
import UpdateCourse from "../components/UpdateCourse";
import CreateCourse from "../components/CreateCourse";
import Home from "../pages/Home";
import StudentLearning from "../components/StudentLearning";

const MainRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/courses" element={<GetAllCourses />} />
      <Route path="/courses/:id" element={<GetCourseById />} />
      <Route path="/login" element={<Login />} />
      <Route path="/logout" element={<Logout />} />
      <Route path="/register" element={<Register />} />
      <Route path="/learning" element={<StudentLearning />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/create-course" element={<CreateCourse />} />
      <Route path="/admin/update-course/:id" element={<UpdateCourse />} />
    </Routes>
  );
};

export default MainRoutes;
