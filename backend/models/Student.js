// const mongoose = require("mongoose");

// const studentSchema = new mongoose.Schema({
//   name: {
//     type: String,
//     required: true
//   },

//    fatherName: {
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
//   class: {
//     type: String,
//     required: true
//   },
//   section: {
//     type: String,
//     required: true
//   },
//   rollNumber: {
//     type: Number,
//     required: true
//   }
// });

// module.exports = mongoose.model("Student", studentSchema);

const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: String,
  fatherName: String,
  class: String,
  section: String,
  email: String,
  phone: String,
  password: String,
  rollNumber: Number,
  role: {
    type: String,
    default: "student"
  }
});

module.exports = mongoose.model("Student", studentSchema);


