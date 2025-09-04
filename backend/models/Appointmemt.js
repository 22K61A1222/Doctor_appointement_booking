const mongoose = require("mongoose");
const appointmentSchema = new mongoose.Schema({
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor' },
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User ' },
  doctorName: String,
  patientName: String,
  issue: String,
  date: String,
  time: String,
});
module.exports = mongoose.model("Appointment", appointmentSchema);