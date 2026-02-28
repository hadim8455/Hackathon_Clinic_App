import Prescription from '../models/Prescription.js';
import Patient from '../models/Patient.js';
import Appointment from '../models/Appointment.js';

// @desc    Create new prescription
// @route   POST /api/prescriptions
// @access  Private (Doctor)
export const createPrescription = async (req, res) => {
    const { appointmentId, patientId, medicines, notes, explanation } = req.body;

    try {
        const prescription = await Prescription.create({
            appointment: appointmentId,
            patient: patientId,
            doctor: req.user._id,
            medicines,
            notes,
            explanation
        });

        // Optionally update patient history
        await Patient.findByIdAndUpdate(patientId, {
            $push: { history: `Prescribed ${medicines.length} medicines on ${new Date().toLocaleDateString()}` }
        });

        res.status(201).json(prescription);
    } catch (error) {
        res.status(500).json({ message: 'Error creating prescription', error: error.message });
    }
};

// @desc    Get all prescriptions for a patient
// @route   GET /api/prescriptions/patient/:patientId
// @access  Private (Patient/Doctor/Admin)
export const getPatientPrescriptions = async (req, res) => {
    try {
        const prescriptions = await Prescription.find({ patient: req.params.patientId })
            .populate('doctor', 'name')
            .populate('appointment', 'date timeSlot')
            .sort({ createdAt: -1 });
        res.json(prescriptions);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching prescriptions', error: error.message });
    }
};
