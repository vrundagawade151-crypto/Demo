import React, { useState } from "react";
import './App.css'
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { useNavigate } from 'react-router-dom';

export function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (res.ok) {
      localStorage.setItem("userId", data.userId);
      navigate("/home_login");
    } else {
      setMessage(data.message);
    }
  };

  return (
    <div className="box">
      <h3 className="fw-semibold">Login Page</h3>
      {message && <p>{message}</p>}

      <Form onSubmit={handleSubmit}>
        <Form.Control type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required />
        <br />
        <Form.Control type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" required />
        <br />
        
        <Button type="submit">Login</Button>
      </Form>
    </div>
  );
}
