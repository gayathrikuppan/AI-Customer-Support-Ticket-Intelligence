import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "../App.css";

function EditTicket() {

  const navigate = useNavigate();
  const { id } = useParams();

  const [ticket, setTicket] = useState({
    subject: "",
    description: "",
    priority: "",
    status: "",
    resolutionTime: ""
  });

  useEffect(() => {
    loadTicket();
  }, []);

  const loadTicket = async () => {
    try {
      const result = await axios.get("http://localhost:8080/api/tickets");
      const data = result.data.find((t) => t.id == id);

      if (data) {
        setTicket(data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const onInputChange = (e) => {
    setTicket({
      ...ticket,
      [e.target.name]: e.target.value
    });
  };

  const updateTicket = async (e) => {
    e.preventDefault();

    try {

      await axios.put(
        `http://localhost:8080/api/tickets/${id}`,
        ticket
      );

      alert("Ticket Updated Successfully");

      navigate("/my-tickets");

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">

      <h1>Edit Ticket</h1>

      <div className="login-box">

        <form onSubmit={updateTicket}>

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={ticket.subject}
            onChange={onInputChange}
          />

          <input
            type="text"
            name="description"
            placeholder="Description"
            value={ticket.description}
            onChange={onInputChange}
          />

          <select
            name="priority"
            value={ticket.priority}
            onChange={onInputChange}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>

          <select
            name="status"
            value={ticket.status}
            onChange={onInputChange}
          >
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Closed">Closed</option>
          </select>

          <input
            type="number"
            name="resolutionTime"
            placeholder="Resolution Time (Days)"
            value={ticket.resolutionTime || ""}
            onChange={onInputChange}
          />

          <br /><br />

          <button type="submit">
            Update Ticket
          </button>

        </form>

      </div>

    </div>
  );
}

export default EditTicket;