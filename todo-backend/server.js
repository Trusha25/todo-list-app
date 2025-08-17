const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let todoItems = [];
let nextTaskId = 1;

app.get("/tasks", (req, res) => {
  res.status(200).json(todoItems);
});

app.post("/tasks", (req, res) => {
  const { title, priority, dueDate, status } = req.body;
  if (!title || !priority || !dueDate || !status) {
    return res.status(400).json({ error: "Please provide all fields." });
  }
  const task = {
    id: nextTaskId++,
    title,
    priority,
    dueDate,
    status
  };
  todoItems.push(task);
  res.status(201).json(task);
});

app.put("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const { title, priority, dueDate, status } = req.body;
  const task = todoItems.find(item => item.id === id);
  if (!task) {
    return res.status(404).json({ error: "Task not found." });
  }
  if (title !== undefined) task.title = title;
  if (priority !== undefined) task.priority = priority;
  if (dueDate !== undefined) task.dueDate = dueDate;
  if (status !== undefined) task.status = status;
  res.json(task);
});

app.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = todoItems.findIndex(item => item.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Task not found." });
  }
  todoItems.splice(index, 1);
  res.status(204).end();
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(` Server is running on http://localhost:${PORT}`);
});
