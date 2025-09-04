const mongoose = require('mongoose');
const doctorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  specialization: { type: String, required: true },
  expertIssues: { type: [String], required: true },
  email: { type: String, required: true },
  availableSlots: [{
    day: { type: String, required: true },
    timeSlots: [{
      selected: { type: Boolean, default: false },
      slots: { type: String, required: true }
    }]
  }]
});
module.exports = mongoose.model('Doctor', doctorSchema);