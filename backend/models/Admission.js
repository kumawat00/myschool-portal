const mongoose = require("mongoose");

const admissionSchema = new mongoose.Schema({
  name: String,
  fatherName: String,
  class: String,
  section: String,
  email: String,
  phone: String,
  password: String,
  status: {
    type: String,
    default: "pending" // pending / approved
  }
});

module.exports = mongoose.model("Admission", admissionSchema);
