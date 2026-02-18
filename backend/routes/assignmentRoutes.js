const express = require("express");
const router = express.Router();
const Assignment = require("../models/Assignment");

// Add assignment
router.post("/", async (req, res) => {
  try {
    const assignment = new Assignment(req.body);
    await assignment.save();
    res.json({ message: "Assignment added" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all assignments
router.get("/", async (req, res) => {
  try {
    const data = await Assignment.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
