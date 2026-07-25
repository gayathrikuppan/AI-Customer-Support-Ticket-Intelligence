import "../App.css";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  return (
    <div className="container">
      <h1>AI Customer Support Ticket Intelligence</h1>

      <div className="login-box">
        <h2>Register</h2>

        <input type="text" placeholder="Enter Username" />
        <br /><br />

        <input type="email" placeholder="Enter Email" />
        <br /><br />

        <input type="password" placeholder="Enter Password" />
        <br /><br />

        <button>Register</button>
        <br /><br />

        <button onClick={() => navigate("/")}>
        Back to Login
        </button>
      </div>
    </div>
  );
}

export default Register;