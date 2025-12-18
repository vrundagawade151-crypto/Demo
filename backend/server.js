import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import db from "./config/db.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/signup", async (req, res) => {
  const { name, username, email, password } = req.body;

  if (!name || !username || !email || !password) {
    return res.status(400).json({ message: "Missing fields" });
  }

  try {
    const [existing] = await db.execute(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    if (existing.length > 0) {
      return res.status(409).json({ message: "User already exists" });
    }

    await db.execute(
      "INSERT INTO users (name, username, email, password) VALUES (?,?,?,?)",
      [name, username, email, password]
    );

    res.status(201).json({ message: "Signup successful" });
  } catch (err) {
    res.status(500).json({ message: "Database error" });
  }
});


app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Missing fields" });
  }

  try {
    const [users] = await db.execute(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    if (users.length === 0) {
      return res.status(401).json({ message: "User not registered" });
    }

    if (users[0].password !== password) {
      return res.status(401).json({ message: "Password wrong" });
    }

    res.status(200).json({
      message: "Login successful",
      userId: users[0].id
    });
  } catch (err) {
    res.status(500).json({ message: "Database error" });
  }
});


app.post("/api/tasks", async (req, res) => {
  const { userId, title, description, date, priority, status } = req.body;

  if (!userId || !title || !description || !date || !priority || !status) {
    return res.status(400).json({ message: "Missing fields" });
  }

  try {
    await db.execute(
      "INSERT INTO tasks (user_id, title, description, task_date, priority, status) VALUES (?,?,?,?,?,?)",
      [userId, title, description, date, priority, status]
    );

    res.status(201).json({ message: "Task added" });
  } catch {
    res.status(500).json({ message: "Database error" });
  }
});


app.get("/api/tasks/:userId", async (req, res) => {
  const { userId } = req.params;

  try {
    const [tasks] = await db.execute(
      "SELECT * FROM tasks WHERE user_id = ?",
      [userId]
    );

    res.status(200).json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Database error" });
  }
});

app.put("/api/tasks/:id", async (req, res) => {
  const { status } = req.body;
  const { id } = req.params;

  try {
    await db.execute(
      "UPDATE tasks SET status = ? WHERE id = ?",
      [status, id]
    );

    res.status(200).json({ message: "Status updated" });
  } catch {
    res.status(500).json({ message: "Database error" });
  }
});


app.delete("/api/tasks/:id", async (req, res) => {
  const { id } = req.params;

  try {
    await db.execute(
      "DELETE FROM tasks WHERE id = ?",
      [id]
    );

    res.status(200).json({ message: "Task deleted" });
  } catch (err) {
    res.status(500).json({ message: "Database error" });
  }
});



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
