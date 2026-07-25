import "../App.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function CreateTicket() {

  const navigate = useNavigate();

  const [ticket, setTicket] = useState({
    subject: "",
    description: ""
  });

  const handleChange = (e) => {
    setTicket({
      ...ticket,
      [e.target.name]: e.target.value
    });
  };

  const saveTicket = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:8080/api/tickets", ticket);
      alert("Ticket Created Successfully");
      navigate("/dashboard");
    } catch (error) {
      console.log(error);
      alert("Error while creating ticket");
    }
  };

  return (
    <div className="container">

      <h1>AI Customer Support Ticket Intelligence</h1>

      <div className="login-box">

        <h2>Create Ticket</h2>

        <form onSubmit={saveTicket}>

          <input
            type="text"
            name="subject"
            placeholder="Enter Subject"
            value={ticket.subject}
            onChange={handleChange}
            required
          />

          <br /><br />

          <textarea
            name="description"
            placeholder="Enter Description"
            rows="5"
            cols="30"
            value={ticket.description}
            onChange={handleChange}
            required
          />

          <br /><br />

          <button type="submit">
            Submit Ticket
          </button>

          <br /><br />

          <button
            type="button"
            onClick={() => navigate("/dashboard")}
          >
            Back
          </button>

        </form>

      </div>

    </div>
  );
}

export default CreateTicket;