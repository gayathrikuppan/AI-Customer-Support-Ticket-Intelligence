import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "../App.css";

function MyTickets() {

  const [tickets, setTickets] = useState([]);
  const [status, setStatus] = useState("All");
  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    loadTickets();
  }, []);

  // Load All Tickets
  const loadTickets = async () => {
    try {
      const result = await axios.get("http://localhost:8080/api/tickets");
      console.log(result.data);
      setTickets(result.data);
    } catch (error) {
      console.log(error);
    }
  };

  // Search Ticket
  const searchTicket = async () => {
    try {

      if (keyword.trim() === "") {
        loadTickets();
        return;
      }

      const result = await axios.get(
        `http://localhost:8080/api/tickets/search/${keyword}`
      );

      setTickets(result.data);

    } catch (error) {
      console.log(error);
    }
  };

  // Filter Tickets
  const filterTickets = async () => {
    try {

      if (status === "All") {
        loadTickets();
        return;
      }

      const result = await axios.get(
        `http://localhost:8080/api/tickets/filter/${status}`
      );

      setTickets(result.data);

    } catch (error) {
      console.log(error);
    }
  };

  // Delete Ticket
  const deleteTicket = async (id) => {
    await axios.delete(`http://localhost:8080/api/tickets/${id}`);
    alert("Ticket Deleted Successfully");
    loadTickets();
  };

  return (
    <div className="container">

      <h1>AI Customer Support Ticket Intelligence</h1>

      <div className="login-box">

        <h2>My Tickets</h2>

        <br />

        <label>Status : </label>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>All</option>
          <option>Open</option>
          <option>Closed</option>
          <option>In Progress</option>
        </select>

        <button
          onClick={filterTickets}
          style={{ marginLeft: "10px" }}
        >
          Filter
        </button>

        <br /><br />

        <input
          type="text"
          placeholder="Search Subject"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />

        <button
          onClick={searchTicket}
          style={{ marginLeft: "10px" }}
        >
          Search
        </button>

        <br /><br />

        <table border="1" cellPadding="10" style={{ margin: "auto" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Subject</th>
              <th>Description</th>
              <th>Category</th>
              <th>Sentiment</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {tickets.map((ticket) => (
              <tr key={ticket.id}>
                <td>{ticket.id}</td>
                <td>{ticket.subject}</td>
                <td>{ticket.description}</td>
                <td>{ticket.category}</td>
                <td>{ticket.sentiment}</td>
                <td>{ticket.priority}</td>
                <td>{ticket.status}</td>

                <td>
                  <Link to={`/edit-ticket/${ticket.id}`}>
                    <button>Edit</button>
                  </Link>

                  <button
                    onClick={() => deleteTicket(ticket.id)}
                    style={{ marginLeft: "10px" }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <br />

        <Link to="/dashboard">
          <button>Back to Dashboard</button>
        </Link>

      </div>

    </div>
  );
}

export default MyTickets;