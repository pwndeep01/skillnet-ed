import { useContext, useState } from "react";
import { loginUser } from "../config/axios";
import { AuthContext } from "../context/AuthContext";
import "../styles/Login.css";
import { useNavigate } from "react-router-dom";
import { toast} from "react-toastify"

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const res = await loginUser({ email: email, password: password });
      // console.log(res);
      setUser(res.data.user);
      navigate("/");
      toast.success("Logged In Successfully")
    } catch (err) {
      console.log(err.response?.data || err.message);
      toast.error("Check Password or Email Again")
    }
  };

  return (
    <div>
      <div className="loginPage">
        <form className="loginForm" onSubmit={submitHandler}>
          <h2>Login</h2>

          <input
            type="text"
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

          <button type="submit">Login</button>
          <p className="authText">
            Already have an account?{" "}
            <span onClick={() => navigate("/register")}>Register</span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
