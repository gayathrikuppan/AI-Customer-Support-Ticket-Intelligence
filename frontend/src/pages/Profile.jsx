import "../App.css";
import { useNavigate } from "react-router-dom";

function Profile() {

  const navigate = useNavigate();

  return (
    <div className="container">

      <h1>AI Customer Support Ticket Intelligence</h1>

      <div className="login-box">

        <h2>Profile</h2>

        <br />

        <p><b>Name:</b> Gayathri</p>

        <p><b>Email:</b> gayathri@example.com</p>

        <p><b>Role:</b> Customer</p>

        <br />

        <button onClick={() => navigate("/dashboard")}>
          Back to Dashboard
        </button>

      </div>

    </div>
  );
}

export default Profile;