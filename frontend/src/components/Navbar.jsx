import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "../styles/Navbar.css";

const Navbar = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  return (
    <>
      <div className="navbar">
        <img
          className="logo"
          src="https://imgs.search.brave.com/GojyDXLFUi9L6JYYvi0ohqvxYKvtbLDKdsuraZNSdF8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pY2Jl/LmllL3dwLWNvbnRl/bnQvdXBsb2Fkcy8y/MDIwLzA5L2xvZ28t/c2tpbGxuZXQucG5n"
          alt=""
        />
        <div className="nav2">
          <Link className="nav" to={"/courses"}>
            Courses
          </Link>
          <Link className="nav" to={"/learning"}>
            Classroom
          </Link>
          <Link className="nav" to={"/login"}>
            Login
          </Link>
          <Link className="nav" to={"/register"}>
            Register
          </Link>
          <Link className="nav" to={"/logout"}>
            Logout
          </Link>
          {user?.role === "admin" && (
            <button
              className="nav adminButton"
              onClick={() => navigate("/admin")}
            >
              Admin Dashboard
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default Navbar;
