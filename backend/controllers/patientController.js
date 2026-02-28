import Patient from '../models/Patient.js';

// @desc    Get all patients
// @route   GET /api/patients
// @access  Private (Admin/Doctor/Receptionist)
export const getPatients = async (req, res) => {
    try {
        const patients = await Patient.find({});
        res.json(patients);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching patients' });
    }
};

// @desc    Register a new patient
// @route   POST /api/patients
// @access  Private (Receptionist/Admin)
export const registerPatient = async (req, res) => {
    try {
        const patient = await Patient.create(req.body);
        res.status(201).json(patient);
    } catch (error) {
        res.status(500).json({ message: 'Error registering patient', error: error.message });
    }
};
