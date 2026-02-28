import Appointment from '../models/Appointment.js';

// @desc    Get all appointments
// @route   GET /api/appointments
// @access  Private
export const getAppointments = async (req, res) => {
    try {
        let appointments;
        if (req.user.role === 'Patient') {
            appointments = await Appointment.find({ patient: req.user._id }).populate('doctor', 'name');
        } else if (req.user.role === 'Doctor') {
            appointments = await Appointment.find({ doctor: req.user._id }).populate('patient', 'firstName lastName');
        } else {
            appointments = await Appointment.find({}).populate('doctor', 'name').populate('patient', 'firstName lastName');
        }
        res.json(appointments);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching appointments' });
    }
};

// @desc    Book a new appointment
// @route   POST /api/appointments
// @access  Private (Receptionist/Admin/Patient)
export const createAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.create(req.body);
        res.status(201).json(appointment);
    } catch (error) {
        res.status(500).json({ message: 'Error booking appointment', error: error.message });
    }
};
