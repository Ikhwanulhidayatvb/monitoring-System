import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Userlist = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    getUsers();
  }, []);

  const getUsers = async () => {
    try {
        const response = await axios.get("http://localhost:5000/users");
       setUsers(response.data);
    }catch (err){
      setError(err.response.data.message);
    } 
  };

  const deleteUser = async (userId) => {
    try {
    await axios.delete(`http://localhost:5000/users/${userId}`);
    getUsers();
    setError('');
  } catch (err) {
    
  if (err.response && err.response.status === 403) {
    setError('Tidak dapat menghapus admin terakhir');
  } else {
    setError('Gagal menghapus pengguna');
    }
  }
};

  return (
    <div>
      <h1 className="title has-text-black">Users</h1>
      <h2 className="subtitle">List of Users</h2>
      <Link to="/users/add" className="button is-primary mb-2">
        Add New
      </Link>
      {error && <p className="has-text-danger">{error}</p>}
      <table className="table is-striped is-fullwidth ">
        <thead>
          <tr>
            <th>No</th>
            <th>Name</th>
            <th>username</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, index) => (
            <tr key={user.uuid}>
              <td>{index + 1}</td>
              <td>{user.name}</td>
              <td>{user.username}</td>
              <td>{user.role}</td>
              <td>
                <Link
                  to={`/users/edit/${user.uuid}`}
                  className="button is-small is-info"
                >
                  Edit
                </Link>
                <button
                  onClick={() => deleteUser(user.uuid)}
                  className="button is-small is-danger"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Userlist;