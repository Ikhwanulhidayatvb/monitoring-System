import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Login from "./components/Login";
import Users from "./pages/Users";
import Monitors from "./pages/Monitors";
import AddUser from "./pages/AddUser";
import EditUser from "./pages/EditUser";
import AddMonitor from "./pages/AddMonitor";
import EditMonitor from "./pages/EditMonitor";

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/users" element={<Users />} />
          <Route path="/users/add" element={<AddUser />} />
          <Route path="/users/edit/:id" element={<EditUser />} />
          <Route path="/monitors" element={<Monitors />} />
          <Route path="/monitors/add" element={<AddMonitor />} />
          <Route path="/monitors/edit/:id" element={<EditMonitor />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;