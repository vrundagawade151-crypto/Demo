import React, { useState } from "react";
import './App.css'
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { Link, useNavigate } from 'react-router-dom';

export function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, username, email, password })
    });

    const data = await res.json();

    if (res.ok) {
      setMessage("Signup successful. Please login.");
      setTimeout(() => navigate("/login"), 1500);
    } else {
      setMessage(data.message);
    }
  };

  return (
    <div className="box">
      <h3 className="fw-semibold">Signup Page</h3>
      {message && <p>{message}</p>}

      <Form onSubmit={handleSubmit}>
        <Form.Control value={name} onChange={e => setName(e.target.value)} placeholder="Name" required />
        <br />
        <Form.Control value={username} onChange={e => setUsername(e.target.value)} placeholder="Username" required />
        <br />
        <Form.Control type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required />
        <br />
        <Form.Control type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" required />
        <br />
        <Button type="submit">Signup</Button>
      </Form>

      <br />
      <p>
        Already signup then <Link to="/login">login</Link>
      </p>
    </div>
  );
}
