import express from 'express';
import Patient from './patientModel.js';

const router = express.Router(); // eslint-disable-line

// Get all tasks
router.get('/', async (req, res) => {
    const patients = await Patient.find();
    res.status(200).json(patients);
});

// create a task
router.post('/', async (req, res) => {
    const patient = await Patient(req.body).save();
    res.status(201).json(patient);
});

export default router;
