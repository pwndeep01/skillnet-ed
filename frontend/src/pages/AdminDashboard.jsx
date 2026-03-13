import React from "react";
import { Link, useNavigate } from "react-router-dom";
import GetAllCourses from "../components/GetAllCourses";
import "../styles/Admin.css"

const AdminDashboard = () => {
  const navigate = useNavigate();
  return (
    <>
       <div className="adminDashboard">
         
      <h1 className="heading">Admin Dashboard</h1>
      <div className="adminDashboardNav">

        <button className="button" onClick={() => navigate("/admin/create-course")}>
          Create Course
        </button>
      </div>
        <GetAllCourses />
       </div>
    </>
  );
};

export default AdminDashboard;
