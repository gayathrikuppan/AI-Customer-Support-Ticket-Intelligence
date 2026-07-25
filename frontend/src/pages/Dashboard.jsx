import "../App.css";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

function Dashboard() {

  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState({
    totalTickets: 0,
    openTickets: 0,
    inProgressTickets: 0,
    closedTickets: 0
  });

  const [recentTickets, setRecentTickets] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [filterResult, setFilterResult] = useState([]);

  useEffect(() => {
    loadDashboard();
    loadRecentTickets();
    loadCategoryChart();
    loadFilterTickets();
  }, []);
   

  const searchTickets = async () => {

  if (search.trim() === "") {
  loadFilterTickets();
  return;
}
  try {
    const result = await axios.get(
      `http://localhost:8080/api/tickets/search/${search}`
    );

    setFilterResult(result.data);

  } catch (error) {
    console.log(error);
  }
};
  const loadDashboard = async () => {
    try {
      const result = await axios.get("http://localhost:8080/api/dashboard");
      setDashboard(result.data);
    } catch (error) {
      console.log(error);
    }
  };

  const loadRecentTickets = async () => {
    try {
      const result = await axios.get("http://localhost:8080/api/tickets/recent");
      setRecentTickets(result.data);
    } catch (error) {
      console.log(error);
    }
  };

  const loadCategoryChart = async () => {
    try {
      const result = await axios.get("http://localhost:8080/api/tickets/category-count");

      const data = result.data.map((item) => ({
        category: item[0],
        count: item[1]
      }));

      setCategoryData(data);

    } catch (error) {
      console.log(error);
    }
  };
   

  const loadFilterTickets = async () => {

  try {

    if (status === "All") {

      const result = await axios.get(
        "http://localhost:8080/api/tickets"
      );

      setFilterResult(result.data);

    } else {

      const result = await axios.get(
        `http://localhost:8080/api/tickets/filter/${status}`
      );

      setFilterResult(result.data);

    }

  } catch (error) {
    console.log(error);
  }

};
  const chartData = [
    {
      name: "Open",
      value: dashboard.openTickets
    },
    {
      name: "Closed",
      value: dashboard.closedTickets
    },
    {
      name: "In Progress",
      value: dashboard.inProgressTickets
    }
  ];

  const COLORS = ["#22c55e", "#ef4444", "#f59e0b"];

  return (
    <div className="container">

      <h1>AI Customer Support Ticket Intelligence</h1>

      <div className="login-box">

        <h2>Dashboard</h2>

        <br />

        <div className="dashboard-cards">

          <div className="card">
            <h3>Total Tickets</h3>
            <h1>{dashboard.totalTickets}</h1>
          </div>

          <div className="card">
            <h3>Open Tickets</h3>
            <h1>{dashboard.openTickets}</h1>
          </div>

          <div className="card">
            <h3>In Progress</h3>
            <h1>{dashboard.inProgressTickets}</h1>
          </div>

          <div className="card">
            <h3>Closed Tickets</h3>
            <h1>{dashboard.closedTickets}</h1>
          </div>

        </div>

        <br />

        <h3>Recent Tickets</h3>

        <table border="1" cellPadding="10" style={{ margin: "auto", width: "90%" }}>

          <thead>
            <tr>
              <th>ID</th>
              <th>Subject</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {recentTickets.map((ticket) => (
              <tr key={ticket.id}>
                <td>{ticket.id}</td>
                <td>{ticket.subject}</td>
                <td>{ticket.status}</td>
              </tr>
            ))}
          </tbody>

        </table>

        <br />

        <h3>Ticket Status Chart</h3>

        <PieChart width={400} height={300}>

          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label
          >
            {chartData.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip />
          <Legend />

        </PieChart>

        <br />

        <h3>Category Wise Tickets</h3>

        <div style={{ width: "100%", height: 320 }}>

          <ResponsiveContainer>

            <BarChart data={categoryData}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="category" />

              <YAxis />

              <Tooltip />

              <Legend />

              <Bar
                dataKey="count"
                fill="#3b82f6"
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

        <br />

        <h3>Search Ticket</h3>

<input
  type="text"
  placeholder="Enter Subject"
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>

&nbsp;

<button onClick={searchTickets}>
  Search
</button>

<br /><br />

<h3>Filter Ticket</h3>

<select
  value={status}
  onChange={(e) => setStatus(e.target.value)}
>
  <option value="All">All</option>
  <option value="Open">Open</option>
  <option value="Closed">Closed</option>
  <option value="In Progress">In Progress</option>
</select>

&nbsp;

<button onClick={loadFilterTickets}>
  Filter
</button>

<br /><br />

<table border="1" cellPadding="10" style={{ margin: "auto", width: "90%" }}>

<thead>

<tr>

<th>ID</th>
<th>Subject</th>
<th>Status</th>
<th>Category</th>

</tr>

</thead>

<tbody>

{filterResult.map((ticket) => (

<tr key={ticket.id}>

<td>{ticket.id}</td>

<td>{ticket.subject}</td>

<td>{ticket.status}</td>

<td>{ticket.category}</td>

</tr>

))}

</tbody>

</table>


<br />

        <button onClick={() => navigate("/create-ticket")}>
          Create Ticket
        </button>

        <br /><br />

        <button onClick={() => navigate("/my-tickets")}>
          My Tickets
        </button>

        <br /><br />

        <button onClick={() => navigate("/profile")}>
          Profile
        </button>

        <br /><br />

        <button onClick={() => navigate("/")}>
          Logout
        </button>

      </div>

    </div>
  );
}

export default Dashboard;