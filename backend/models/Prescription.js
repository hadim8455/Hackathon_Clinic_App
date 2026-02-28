import mongoose from "mongoose";

const medicineSchema = mongoose.Schema({
    name: { type: String, required: true },
    dosage: { type: String, required: true },
    duration: { type: String, required: true },
    instructions: { type: String }
});

const prescriptionSchema = mongoose.Schema(
    {
        appointment: { type: mongoose.Schema.Types.ObjectId, ref: "Appointment", required: true },
        patient: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true },
        doctor: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        medicines: [medicineSchema],
        notes: { type: String },
        pdfUrl: { type: String },
        explanation: { type: String } // AI generated explanation
    },
    {
        timestamps: true,
    }
);

const Prescription = mongoose.model("Prescription", prescriptionSchema);
export default Prescription;
