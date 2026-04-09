const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let tasks = [];

// ✅ Root route (fixes "Cannot GET /")
app.get('/', (req, res) => {
  res.send("Task Manager API is running");
});

// ✅ GET all tasks
app.get('/tasks', (req, res) => {
  res.json({
    success: true,
    data: tasks
  });
});

// ✅ POST create task
app.post('/tasks', (req, res) => {
  const { title } = req.body;

  // Better validation
  if (!title || title.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Title is required"
    });
  }

  const newTask = {
    id: Date.now().toString(),
    title: title.trim(),
    completed: false,
    createdAt: new Date()
  };

  tasks.push(newTask);

  res.status(201).json({
    success: true,
    data: newTask
  });
});

// ✅ PATCH toggle task
app.patch('/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id === req.params.id);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  task.completed = !task.completed;

  res.json({
    success: true,
    data: task
  });
});

// ✅ DELETE task (with check)
app.delete('/tasks/:id', (req, res) => {
  const initialLength = tasks.length;

  tasks = tasks.filter(t => t.id !== req.params.id);

  if (tasks.length === initialLength) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  res.json({
    success: true,
    message: "Task deleted"
  });
});


// ✅ UPDATE task title
app.patch('/tasks/:id/title', (req, res) => {
  const { title } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Title is required"
    });
  }

  const task = tasks.find(t => t.id === req.params.id);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  task.title = title.trim();

  res.json({
    success: true,
    data: task
  });
});
// ✅ Start server
app.listen(5000, () => console.log("Server running on port 5000"));