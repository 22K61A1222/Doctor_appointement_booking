const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");
const User = require("../models/User");
const nodemailer = require("nodemailer");

// POST /appointments
const createAppointment = async (req, res) => {
  try {
    const { patientName, patientId, doctorId, issue, dayName, time } = req.body;

    // Convert incoming date string into weekday (if using weekdays in Doctor schema)
    const selectDate = new Date(dayName);
    const date = selectDate.toLocaleDateString("en-US", { weekday: "long" });

    const doctorData = await Doctor.findById(doctorId);
    if (!doctorData) return res.status(404).json({ error: "Doctor not found" });

    const userData = await User.findById(patientId);
    if (!userData) return res.status(404).json({ error: "User not found" });

    const existingAppointment = await Appointment.findOne({
      doctorId,
      date,
      time,
    });

    if (existingAppointment) {
      return res.status(400).json({
        error: "Appointment already booked for the specified date and time",
      });
    }

    const appointment = new Appointment({
      patientName,
      patientId,
      doctorId,
      doctorName: doctorData.name,
      issue,
      date,
      time,
    });

    const savedAppointment = await appointment.save();

    // Update doctor's availableSlots
    await Doctor.findOneAndUpdate(
      { _id: doctorId, "availableSlots.day": date },
      { $set: { "availableSlots.$.timeSlots.$[elem].selected": true } },
      { arrayFilters: [{ "elem.slots": time }], new: true }
    );

    // Setup nodemailer transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL,
        pass: process.env.APP_PASSWORD,
      },
    });

    // Send confirmation emails
    await transporter.sendMail({
      from: "The Appointment Booking System :)",
      to: userData.email,
      subject: "Appointment Confirmation",
      text: `Dear ${patientName}, your appointment with Dr. ${doctorData.name} on ${date} at ${time} has been successfully booked.`,
    });

    await transporter.sendMail({
      from: "The Appointment Booking System",
      to: doctorData.email,
      subject: "Appointment Confirmation",
      text: `Dear Dr. ${doctorData.name}, you have a new appointment booked by ${patientName} on ${date} at ${time}.`,
    });

    res.json({
      message: "Appointment booked successfully",
      appointment: savedAppointment,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};

module.exports = {
  createAppointment,
};
