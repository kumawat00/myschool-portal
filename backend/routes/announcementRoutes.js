const express = require("express");
const router = express.Router();
const Announcement = require("../models/Announcement");

// Add announcement
router.post("/", async (req, res) => {
  try {
    const announcement = new Announcement(req.body);
    await announcement.save();
    res.json({ message: "Announcement added" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all announcements
router.get("/", async (req, res) => {
  try {
    const data = await Announcement.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
