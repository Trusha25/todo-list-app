import React, { useEffect, useState } from "react";
import axios from "axios";

const apiURL = "http://localhost:5000/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Low");
  const [dueDate, setDueDate] = useState("");
  const [status, setStatus] = useState("Pending");
  const [editId, setEditId] = useState(null);

  // Load tasks from backend
  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    const res = await axios.get(apiURL);
    // sort by priority: High > Medium > Low
    const sorted = [...res.data].sort((a, b) => {
      const order = { High: 1, Medium: 2, Low: 3 };
      return order[a.priority] - order[b.priority];
    });
    setTasks(sorted);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const task = { title, priority, dueDate, status };

    if (editId) {
      await axios.put(`${apiURL}/${editId}`, task);
      setEditId(null);
    } else {
      await axios.post(apiURL, task);
    }

    setTitle("");
    setPriority("Low");
    setDueDate("");
    setStatus("Pending");
    loadTasks();
  };

  const handleEdit = (task) => {
    setEditId(task.id);
    setTitle(task.title);
    setPriority(task.priority);
    setDueDate(task.dueDate);
    setStatus(task.status);
  };

  const handleDelete = async (id) => {
    await axios.delete(`${apiURL}/${id}`);
    loadTasks();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
        Todo App
      </h1>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="max-w-md mx-auto bg-white shadow rounded p-4 space-y-3 mb-6"
      >
        <input
          type="text"
          placeholder="Task Title"
          className="w-full border rounded p-2"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <select
          className="w-full border rounded p-2"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        <input
          type="date"
          className="w-full border rounded p-2"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          required
        />
        <select
          className="w-full border rounded p-2"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
        <button
          type="submit"
          className="bg-blue-500 text-white w-full py-2 rounded hover:bg-blue-600"
        >
          {editId ? "Update Task" : "Add Task"}
        </button>
      </form>

      {/* Task List */}
      <div className="max-w-md mx-auto space-y-3">
        {tasks.length === 0 ? (
          <p className="text-gray-500">No tasks yet. Add one above!</p>
        ) : (
          tasks.map((task) => (
            <div
              key={task.id}
              className="bg-white shadow rounded p-4 flex justify-between items-center"
            >
              <div>
                <p className="font-bold">{task.title}</p>
                <p
                  className={`text-sm ${
                    task.priority === "High"
                      ? "text-red-600"
                      : task.priority === "Medium"
                      ? "text-yellow-600"
                      : "text-green-600"
                  }`}
                >
                  Priority: {task.priority}
                </p>
                <p className="text-sm text-gray-600">Due: {task.dueDate}</p>
                <p className="text-sm text-gray-600">Status: {task.status}</p>
              </div>
              <div className="space-x-2">
                <button
                  onClick={() => handleEdit(task)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(task.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
