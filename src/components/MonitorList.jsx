import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useSelector } from "react-redux";

const MonitorList = () => {
  const [monitors, setMonitors] = useState([]);
  const [message, setMessage] = useState("");
  const { user } = useSelector((state) => state.auth);

  

  useEffect(() => {
    getMonitors();
    const interval = setInterval(getMonitors, 5000);
    return () => clearInterval(interval);
  }, []);

  const getMonitors = async () => {
    const response = await axios.get("http://localhost:5000/monitors");
    setMonitors(response.data);
  };

  const deleteMonitor = async (monitorId) => {
    await axios.delete(`http://localhost:5000/monitors/${monitorId}`);
    getMonitors();
  };

const sendNotification = async (monitorId) => {
    try {
      await axios.post(`http://localhost:5000/monitors/${monitorId}/notify`);
      setMessage("Notification sent successfully");
      setTimeout(() => setMessage(""), 3000); // Hapus pesan setelah 3 detik
    } catch (error) {
      console.error("Error saat mengirim notifikasi:", error);
      setMessage("gagal mengirim notifikasi, silahkan coba lagi.");
      setTimeout(() => setMessage(""), 3000); // Hapus pesan setelah 3 detik
    }
  };
  return (
    <div>
      <h1 className="title has-text-black">Monitoring Data</h1>
      <h2 className="subtitle">List of Data Monitor</h2>
      {message && (
        <div className={`notification ${message.includes("successfully") ? "is-success" : "is-danger"}`}>
          {message}
        </div>
      )}
      {user && user.role === "admin" && (
        <Link to="/monitors/add" className="button is-primary mb-2">
          Add New
        </Link>
      )}
      <table className="table is-striped is-fullwidth">
        <thead>
          <tr>
            <th>No</th>
            <th>Judul</th>
            <th>Nomor Kontrak</th>
            <th>Tanggal Berakhir</th>
           { user && user.role === "admin" && <th>Email Penerima</th>}
            <th>Created By</th>
            {user && user.role === "admin" && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {monitors.map((monitor, index) => (
            <tr key={monitor.uuid}>
              <td>{index + 1}</td>
              <td>{monitor.name}</td>
              <td>{monitor.nokontrak}</td>
              <td>{new Date(monitor.tglakhir).toLocaleDateString()}</td>
              {user && user.role === "admin" && <td>{monitor.email}</td>}
              <td>{monitor.user.name}</td>
              {user && user.role === "admin" && (
                <td>
                  <Link
                    to={`/monitors/edit/${monitor.uuid}`}
                    className="button is-small is-info mr-1"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => deleteMonitor(monitor.uuid)}
                    className="button is-small is-danger mr-1"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => sendNotification(monitor.uuid)}
                    className="button is-small is-warning"
                  >
                    Send Notification
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default MonitorList;