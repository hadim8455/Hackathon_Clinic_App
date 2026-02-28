import mongoose from "mongoose";

const patientSchema = mongoose.Schema(
    {
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        firstName: { type: String, required: true },
        lastName: { type: String, required: true },
        age: { type: Number, required: true },
        gender: { type: String, enum: ["Male", "Female", "Other"], required: true },
        contactNumber: { type: String },
        bloodGroup: { type: String },
        address: { type: String },
        history: { type: [String], default: [] }
    },
    {
        timestamps: true,
    }
);

const Patient = mongoose.model("Patient", patientSchema);
export default Patient;
