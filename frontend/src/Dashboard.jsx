import React, { useState, useEffect } from "react";
import "./App.css";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { useNavigate } from "react-router-dom";


export function Dashboard() {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [priority, setPriority] = useState("High");
  const [tasks, setTasks] = useState([]);
  const [statusFilter, setStatusFilter] = useState("pending");
  const [status, setStatus] = useState("pending");

  useEffect(() => {
    if (!userId) {
      navigate("/login");
    } else {
      fetchTasks();
    }
  }, [userId, navigate]);

  const fetchTasks = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/tasks/${userId}`);
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      console.error("Error fetching tasks", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:5000/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId,
        title,
        description,
        date,
        priority,
        status,
      }),
    });

    fetchTasks();
    setTitle("");
    setDescription("");
    setDate("");
    setStatus("pending");
  };

  const logout = () => {
  localStorage.removeItem("userId");
  navigate("/home", { replace: true });
};


  const remove_task = async (taskId) => {
    await fetch(`http://localhost:5000/api/tasks/${taskId}`, {
      method: "DELETE",
    });
    fetchTasks();
  };

  const updateStatus = async (taskId, newStatus) => {
    await fetch(`http://localhost:5000/api/tasks/${taskId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    fetchTasks();
  };

  return (
    <Container fluid>
      <Row>
        {/* LEFT COLUMN */}
        <Col md={6}>
        <br /><br />
          <div className="box">
            <h3>Task Management</h3>
            <Button variant="danger" onClick={logout}>
              Logout
            </Button>

            <hr />

            {/* ADD TASK FORM */}
            <Form onSubmit={handleSubmit}>
              <Form.Control
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Title"
                required
              />
              <br />

              <Form.Control
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Description"
                required
              />
              <br />

              <Form.Control
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
              <br />

              <Form.Select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option>Select Priority</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </Form.Select>

              <br />

              {/* STATUS */}
              <Form.Check
                type="radio"
                label="Pending"
                name="taskStatus"
                value="pending"
                checked={status === "pending"}
                onChange={(e) => setStatus(e.target.value)}
              />
              <Form.Check
                type="radio"
                label="Completed"
                name="taskStatus"
                value="completed"
                checked={status === "completed"}
                onChange={(e) => setStatus(e.target.value)}
              />

              <br />
              <Button type="submit">Add Task</Button>
            </Form>
          </div>
        </Col>

        {/* RIGHT COLUMN */}
        <Col md={6}>
        <br /><br />
          <h5>Filter Tasks</h5>
          <Form>
            <Form.Check
              type="radio"
              label="Pending"
              name="statusFilter"
              value="pending"
              checked={statusFilter === "pending"}
              onChange={(e) => setStatusFilter(e.target.value)}
            />
            <Form.Check
              type="radio"
              label="Completed"
              name="statusFilter"
              value="completed"
              checked={statusFilter === "completed"}
              onChange={(e) => setStatusFilter(e.target.value)}
            />
          </Form>

          <hr />

          <h4>Your Tasks</h4>

          {tasks
            .filter((t) => t.status === statusFilter)
            .map((t) => (
              <div key={t.id}>
                <b>{t.title}</b> ({t.priority})
                <br />
                {t.description}
                <br />
                Date: {t.task_date}
                <br />

                Status:
                <Form.Select
                  value={t.status}
                  onChange={(e) =>
                    updateStatus(t.id, e.target.value)
                  }
                  style={{
                    width: "150px",
                    display: "inline-block",
                    marginLeft: "10px",
                  }}
                >
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                </Form.Select>

                <br />
                <br />

                <Button
                  variant="danger"
                  onClick={() => remove_task(t.id)}
                >
                  Delete
                </Button>

                <hr />
              </div>
            ))}
        </Col>
      </Row>
    </Container>
  );
}
