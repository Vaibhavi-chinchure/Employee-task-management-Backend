const taskService = require("../services/taskService");

exports.listTasks = async (req, res) => {
  try {
    const tasks = await taskService.getTasks(req.user);
    res.json(tasks);
  } catch (error) {
    console.error("listTasks error:", error);
    res.status(500).json({ message: error.message || "Unable to load tasks" });
  }
};

exports.createTask = async (req, res) => {
  try {
    const result = await taskService.createTask(req.body);
    res.status(201).json({ message: "Task created successfully", taskId: result[0].insertId });
  } catch (error) {
    console.error("createTask error:", error);
    res.status(500).json({ message: error.message || "Unable to create task" });
  }
};

exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await taskService.updateTask(id, req.body);

    if (result[0].affectedRows === 0) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task updated successfully" });
  } catch (error) {
    console.error("updateTask error:", error);
    res.status(500).json({ message: error.message || "Unable to update task" });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await taskService.deleteTask(id);

    if (result[0].affectedRows === 0) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    console.error("deleteTask error:", error);
    res.status(500).json({ message: error.message || "Unable to delete task" });
  }
};
