// const mongoose = require("mongoose");

// const teacherSchema = new mongoose.Schema({
//   name: {
//     type: String,
//     required: true
//   },
//   email: {
//     type: String,
//     required: true,
//     unique: true
//   },
//   password: {
//     type: String,
//     required: true
//   },
//   subject: {
//     type: String,
//     required: true
//   },
//   phone: {
//     type: String,
//     required: true
//   }
  
// });

// module.exports = mongoose.model("Teacher", teacherSchema);

const mongoose = require("mongoose");

const teacherSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  subject: String,
  phone: String,
  role: {
    type: String,
    default: "teacher"
  }
});

module.exports = mongoose.model("Teacher", teacherSchema);
