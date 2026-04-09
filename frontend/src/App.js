import { useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:5000";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 1. Fetch Tasks
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API}/tasks`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setTasks(data.data || []);
      setError("");
    } catch (err) {
      setError(err.message || "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  // 2. Add Task
  const addTask = async () => {
    if (!title.trim()) return;
    try {
      const res = await fetch(`${API}/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title })
      });
      if (res.ok) {
        setTitle("");
        fetchTasks();
      }
    } catch (err) { setError("Failed to add task"); }
  };

  // 3. Update Title (Inline Editing)
  const updateTaskTitle = async (id, newTitle) => {
    if (!newTitle.trim()) return;
    try {
      const res = await fetch(`${API}/tasks/${id}/title`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTitle })
      });
      if (!res.ok) throw new Error("Update failed");
      fetchTasks();
    } catch (err) { setError(err.message); }
  };

  // 4. Toggle Status (Checkbox)
  const toggleTask = async (id) => {
    try {
      await fetch(`${API}/tasks/${id}`, { method: "PATCH" });
      fetchTasks();
    } catch (err) { setError("Failed to update"); }
  };

  // 5. Delete Task
  const deleteTask = async (id) => {
    try {
      await fetch(`${API}/tasks/${id}`, { method: "DELETE" });
      fetchTasks();
    } catch (err) { setError("Failed to delete"); }
  };

  // 6. Search Logic
  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      <div className="card">
        <header>
          <h1>Task Manager</h1>
          <p className="stats">{tasks.filter(t => !t.completed).length} items pending</p>
        </header>

        {/* Search Input */}
        <input
          className="search-input"
          placeholder="🔍 Search tasks..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        {/* Create Input */}
        <div className="input-group">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            placeholder="Add new task..."
          />
          <button onClick={addTask} className="add-btn">+</button>
        </div>

        {/* Feedback indicators */}
        {loading && <p className="loading-text">Updating list...</p>}
        {error && <p className="error-msg">{error}</p>}

        {/* Task List */}
        <ul className="task-list">
          {filteredTasks.length === 0 && !loading && (
            <p className="empty-state">No tasks found</p>
          )}

          {filteredTasks.map((task) => (
            <li key={task.id} className={`task-item ${task.completed ? "done" : ""}`}>
              <input
                className="edit-input"
                value={task.title}
                onChange={(e) => {
                  // Updates UI immediately while typing
                  setTasks(tasks.map(t => t.id === task.id ? { ...t, title: e.target.value } : t));
                }}
                onBlur={() => updateTaskTitle(task.id, task.title)}
                onKeyDown={(e) => e.key === "Enter" && updateTaskTitle(task.id, task.title)}
              />
              <div className="button-group">
                <button title="Toggle" onClick={() => toggleTask(task.id)} className="complete-btn">✔</button>
                <button title="Delete" onClick={() => deleteTask(task.id)} className="delete-btn">✕</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
