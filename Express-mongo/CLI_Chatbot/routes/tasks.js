const express = require("express");
const router = express.Router();
const { authMiddleware, backendOnly } = require("../middleware/auth");

// POST /assign-task → assign a task to the logged-in backend dev
router.post("/assign-task", authMiddleware, backendOnly, (req, res) => {
  const { task } = req.body;

  if (!task) {
    return res.status(400).json({ message: "Task is required" });
  }

  res.json({
    message: `Task assigned to ${req.user.name}`,
    task: task
  });
});

module.exports = router;
