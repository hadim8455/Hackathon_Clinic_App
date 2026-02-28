import mongoose from "mongoose";

const diagnosisLogSchema = mongoose.Schema(
    {
        patient: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true },
        doctor: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        symptoms: [{ type: String }],
        aiAnalysis: {
            possibleConditions: [{ type: String }],
            riskLevel: { type: String, enum: ["Low", "Medium", "High"] },
            suggestedTests: [{ type: String }]
        },
        doctorNotes: { type: String }
    },
    {
        timestamps: true,
    }
);

const DiagnosisLog = mongoose.model("DiagnosisLog", diagnosisLogSchema);
export default DiagnosisLog;
