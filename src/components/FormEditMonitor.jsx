import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const FormEditMonitor = () => {
  const [name, setName] = useState("");
  const [nokontrak, setNokontrak] = useState("");
  const [tglakhir, setTglakhir] = useState("");
  const [email, setUsername] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const getMonitorById = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/monitors/${id}`
        );
        setName(response.data.name);
        setNokontrak(response.data.nokontrak);
        setTglakhir(response.data.tglakhir);
      } catch (error) {
        if (error.response) {
          setMsg(error.response.data.msg);
        }
      }
    };
    getMonitorById();
  }, [id]);

  const updateMonitor = async (e) => {
    e.preventDefault();
    try {
      await axios.patch(`http://localhost:5000/monitors/${id}`, {
        name: name,
        nokontrak: nokontrak,
        tglakhir: tglakhir,
        email: email,
      
      });
      navigate("/monitors");
    } catch (error) {
      if (error.response) {
        setMsg(error.response.data.msg);
      }
    }
  };

  return (
    <div>
      <h1 className="title has-text-black">Monitoring Data</h1>
      <h2 className="subtitle">Edit Data</h2>
      <div className="card is-shadowless">
        <div className="card-content">
          <div className="content">
            <form onSubmit={updateMonitor}>
              <p className="has-text-centered">{msg}</p>
              <div className="field">
                <label className="label">Judul</label>
                <div className="control">
                  <input
                    type="text"
                    className="input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Judul Kontrak"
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
                  />
                </div>
              </div>
              <div className="field">
                <label className="label">Email Notifikasi</label>
                <div className="control">
                  <input
                    type="email"
                    className="input"
                    value={email}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Email untuk notifikasi"
                  />
                </div>
              </div>
              <div className="field">
                <div className="control">
                  <button type="submit" className="button is-success">
                    Update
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

export default FormEditMonitor;