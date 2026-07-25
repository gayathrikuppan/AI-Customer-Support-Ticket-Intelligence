import "../App.css";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  return (
    <div className="container">
      <h1>AI Customer Support Ticket Intelligence</h1>

      <div className="login-box">
        <h2>Login</h2>

        <input type="text" placeholder="Enter Username" />

        <br /><br />

        <input type="password" placeholder="Enter Password" />

        <br /><br />

        <button onClick={() => navigate("/dashboard")}>
        Login
        </button>

        <br /><br />

        <button onClick={() => navigate("/register")}>
         Register
        </button>


      </div>
    </div>
  );
}

export default Login;