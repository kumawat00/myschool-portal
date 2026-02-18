const express = require("express");
const router = express.Router();
const Admission = require("../models/Admission");
const Student = require("../models/Student");

// Student admission form submit
router.post("/", async (req, res) => {
  try {
    const admission = new Admission(req.body);
    await admission.save();
    res.json({ message: "Admission request submitted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin: get all admissions
router.get("/", async (req, res) => {
  const admissions = await Admission.find();
  res.json(admissions);
});

// Admin: approve admission
router.post("/approve/:id", async (req, res) => {
  try {
    const admission = await Admission.findById(req.params.id);

    if (!admission) {
      return res.status(404).json({ message: "Admission not found" });
    }

    // Create student
    const student = new Student({
      name: admission.name,
      email: admission.email,
      password: admission.password,
      class: admission.class,
      section: admission.section,
      rollNumber: Math.floor(Math.random() * 1000)
    });

    await student.save();

    admission.status = "approved";
    await admission.save();

    res.json({ message: "Student approved and added" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
