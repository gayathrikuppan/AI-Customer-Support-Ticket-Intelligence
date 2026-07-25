import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreateTicket from "./pages/CreateTicket";
import MyTickets from "./pages/MyTickets";
import Profile from "./pages/Profile";
import EditTicket from "./pages/EditTicket";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/create-ticket" element={<CreateTicket />} /> 
      <Route path="/my-tickets" element={<MyTickets />} /> 
      <Route path="/profile" element={<Profile />} />
      <Route path="/edit-ticket/:id" element={<EditTicket />} />
    </Routes>
  );
}

export default App;