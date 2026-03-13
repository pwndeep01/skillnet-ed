import { useState } from "react";
import { registerUser } from "../config/axios";
import "../styles/Register.css"
import { useNavigate } from "react-router-dom";
import { toast} from "react-toastify"

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate()

  const submitHandler = async (e) => {
    e.preventDefault();
    const data = { email, password, username };
    try {
      const res = await registerUser(data);
      // console.log(res);
      // console.log(res.data.message);
      toast.success("User Registered")
      navigate("/")
    } catch (err) {
      console.log(err.response?.data || err.message);
      toast.error("All fields are required")
    }
  };

  return (
    <div>
      <div className="authPage">
        <form className="authForm" onSubmit={submitHandler}>
          <h2>Create Account</h2>

          <input
            type="text"
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
            value={username}
          />

          <input
            type="email"
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            value={email}
          />

          <input
            type="password"
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            value={password}
          />

          <button type="submit">Register</button>

          <p className="authText">
            Already have an account? <a href="/login">Login</a>
          </p>
        </form>
      </div>

    </div>
  );
};

export default Register;
