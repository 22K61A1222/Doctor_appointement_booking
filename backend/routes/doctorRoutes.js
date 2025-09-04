const express = require('express');
const doctorsController = require('../controllers/doctorController');

const router = express.Router();

// Populate dummy data for doctors
router.post('/dummy', doctorsController.populateDummyDoctors);

// GET /doctors
router.get('/', doctorsController.getAllDoctors);

// GET /doctors/:id
router.get('/:id', doctorsController.getAllDoctor);

// PUT /doctors/:id/timeSlots/:timeSlotId/select
router.put('/:id/timeSlots/:timeSlotId/select', doctorsController.selectTimeSlot);

// GET /doctors/selected
router.get('/selected', doctorsController.getDoctorsWithSelectedSlots);

// DELETE /doctors
router.delete('/', doctorsController.deleteAllDoctors);

module.exports = router;
