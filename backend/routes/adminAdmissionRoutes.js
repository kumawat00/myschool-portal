const express = require("express");
const router = express.Router();

const Admission = require("../models/Admission");
const Student = require("../models/Student");

/* 1️⃣ Get all admissions */
router.get("/", async (req, res) => {
  const admissions = await Admission.find();
  res.json(admissions);
});

/* 2️⃣ Approve admission */
router.post("/approve/:id", async (req, res) => {
  try {
    const admission = await Admission.findById(req.params.id);
    if (!admission) {
      return res.status(404).json({ message: "Admission not found" });
    }

    // Auto roll number
    const lastStudent = await Student.findOne().sort({ rollNumber: -1 });
    const newRoll = lastStudent ? lastStudent.rollNumber + 1 : 1;

    // Create student
    const student = new Student({
      name: admission.name,
      fatherName: admission.fatherName,
      class: admission.class,
      section: admission.section,
      email: admission.email,
      password: admission.password,
      rollNumber: newRoll
    });

    await student.save();
    await Admission.findByIdAndDelete(req.params.id);

    res.json({ message: "Admission approved & student created" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
