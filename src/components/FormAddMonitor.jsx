import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const FormAddMonitor = () => {
  const [name, setName] = useState("");
  const [nokontrak, setNokontrak] = useState("");
  const [tglakhir, setTglakhir] = useState("");
  const [email, setUsername] = useState(""); 
  const [msg, setMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const saveMonitor = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMsg("");
    try {
      const response = await axios.post("http://localhost:5000/monitors", {
        name,
        nokontrak,
        tglakhir,
        email, // Pastikan email dikirim
      });
      console.log("Respons dari server:", response.data);
      setMsg("Data Berhasil ditambahkan dan notifikasi telah dikirim");
      navigate("/monitors");
    } catch (error) {
      console.error("Error saat menyimpan monitor:", error);
      setMsg(error.response?.data?.msg || "Terjadi kesalahan");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <h1 className="title has-text-black">Monitoring Data</h1>
      <h2 className="subtitle">Add New Data</h2>
      <div className="card is-shadowless">
        <div className="card-content">
          <div className="content">
            <form onSubmit={saveMonitor}>
            {msg && (
                <div className={`notification ${msg.includes("berhasil") ? "is-success" : "is-danger"}`}>
                  {msg}
                </div>
              )}
              <p className="has-text-centered">{msg}</p>
              <div className="field">
                <label className="label">Judul Kontrak</label>
                <div className="control">
                  <input
                    type="text"
                    className="input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Judul Kontrak"
                    required
                  />
                </div>
              </div>
              <div className="field">
                <label className="label">Nomor Kontrak</label>
                <div className="control">
                  <input
                    type="text"
                    className="input"
                    value={nokontrak}
                    onChange={(e) => setNokontrak(e.target.value)}
                    placeholder="Nomor Kontrak"
                    required
                  />
                </div>
              </div>
              <div className="field">
                <label className="label">Tanggal Berakhir</label>
                <div className="control">
                  <input
                    type="date"
                    className="input"
                    value={tglakhir}
                    onChange={(e) => setTglakhir(e.target.value)}
                    placeholder="Tanggal Berakhir"
                    required
                  />
                </div>
              </div>
              <div className="field">
                <label className="label">Notifikasi Akan Dikirim Ke Email Ini</label>
                <div className="control">
                  <input
                    type="email"
                    className="input"
                    value={email}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Email Penerima"
                    required
                  />
                </div>
              </div>
              <div className="field">
                <div className="control">
                <button type="submit" className={`button is-success ${isLoading ? 'is-loading' : ''}`} disabled={isLoading}>
                    Save
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormAddMonitor;