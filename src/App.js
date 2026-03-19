// App.js
import React, { useState } from "react";
import "./App.css";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState("");
  const [content, setContent] = useState("");
  const [myData, setMyData] = useState([]);
  const [users, setUsers] = useState([]);
  const [allData, setAllData] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [editId, setEditId] = useState("");

  const API = "https://storage-backend-d4kq.onrender.com";

  // Signup
  const signup = async () => {
    const res = await fetch(`${API}/signup`, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    alert(data.message);
  };

  // Login
  const login = async () => {
    const res = await fetch(`${API}/login`, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();

    if (data.token) {
      setToken(data.token);
      setIsAdmin(data.isAdmin);
      alert("Login success");
    } else {
      alert(data.message);
    }
  };

  // Save
  const saveData = async () => {
    const res = await fetch(`${API}/save`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token,
      },
      body: JSON.stringify({ content }),
    });
    const data = await res.json();
    alert(data.message);
    setContent("");
    getMyData();
  };

  // Get my data
  const getMyData = async () => {
    const res = await fetch(`${API}/mydata`, {
      headers: { Authorization: token },
    });
    const data = await res.json();
    setMyData(data);
  };

  // Delete
  const deleteData = async (id) => {
    const res = await fetch(`${API}/delete/${id}`, {
      method: "DELETE",
      headers: { Authorization: token },
    });
    const data = await res.json();
    alert(data.message);
    getMyData();
  };

  // Update
  const updateData = async () => {
    const res = await fetch(`${API}/update/${editId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: token,
      },
      body: JSON.stringify({ content }),
    });
    const data = await res.json();
    alert(data.message);
    setContent("");
    setEditId("");
    getMyData();
  };

  // Admin users
  const getUsers = async () => {
    const res = await fetch(`${API}/admin/users`, {
      headers: { Authorization: token },
    });
    const data = await res.json();
    setUsers(data);
  };

  // Admin data
  const getAllData = async () => {
    const res = await fetch(`${API}/admin/data`, {
      headers: { Authorization: token },
    });
    const data = await res.json();
    setAllData(data);
  };

  return (
    <div className="container">
      <h1>🚀 Storage App</h1>

      {/* AUTH */}
      <div className="card">
        <h2>Signup / Login</h2>
        <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <div>
          <button onClick={signup}>Signup</button>
          <button onClick={login}>Login</button>
        </div>
      </div>

      {/* DATA */}
      <div className="card">
        <h2>My Data</h2>

        <input
          placeholder="Enter content"
          value={content}
          onChange={e => setContent(e.target.value)}
        />

        <div>
          <button onClick={saveData}>Save</button>
          <button onClick={getMyData}>Load</button>

          {editId && (
            <button className="update" onClick={updateData}>
              Update
            </button>
          )}
        </div>

        <ul>
          {myData.map((d) => (
            <li key={d._id}>
              {d.content}

              <button
                className="edit"
                onClick={() => {
                  setContent(d.content);
                  setEditId(d._id);
                }}
              >
                Edit
              </button>

              <button
                className="delete"
                onClick={() => deleteData(d._id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* ADMIN */}
      {isAdmin && (
        <div className="card">
          <h2>Admin Panel</h2>

          <button onClick={getUsers}>Users</button>
          <button onClick={getAllData}>All Data</button>

          <h3>Users</h3>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Email</th>
                <th>Admin</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u._id}>
                  <td>{u._id}</td>
                  <td>{u.email}</td>
                  <td>{u.isAdmin ? "Yes" : "No"}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3>All Data</h3>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>UserID</th>
                <th>Content</th>
              </tr>
            </thead>
            <tbody>
              {allData.map(d => (
                <tr key={d._id}>
                  <td>{d._id}</td>
                  <td>{d.userId}</td>
                  <td>{d.content}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default App;
