import { useState } from "react";
import { logoutUser } from "../config/axios";
import "../styles/Login.css";
import { useNavigate } from "react-router-dom";
import { toast} from "react-toastify"


const Logout = () => {
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const res = await logoutUser();
      // console.log(res);
      console.log(res.data.message);
      toast.success("We'll See You Again")
      navigate("/");
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  return (
    <div className="logoutPage">
      <div className="logoutCard">
        <h2>Logout</h2>
        <p>Are you sure you want to logout?</p>

        <div className="logoutButtons">
          <button className="logoutBtn" onClick={submitHandler}>
            Logout
          </button>

          <button className="cancelBtn" onClick={() => navigate("/")}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default Logout;
