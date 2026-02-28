import { generateGeminiContent } from '../services/geminiService.js';
import DiagnosisLog from '../models/DiagnosisLog.js';
import Patient from '../models/Patient.js';

// @desc    AI Feature 1: Smart Symptom Checker
// @route   POST /api/ai/symptom-checker
// @access  Private (Doctor/Admin)
export const checkSymptoms = async (req, res) => {
    const { patientId, symptoms, age, gender, history } = req.body;
    const prompt = `Smart Symptom Checker:
Patient Age: ${age}
Gender: ${gender}
History: ${history.join(", ") || "None"}
Symptoms: ${symptoms.join(", ")}
Please provide possible conditions, a risk level (Low, Medium, High), and suggested tests. Return ONLY perfectly valid JSON with keys: possibleConditions (array), riskLevel (string), suggestedTests (array).`;

    try {
        const aiResponseText = await generateGeminiContent(prompt);
        // Parse the JSON. In case AI returns markdown wrapper, strip it.
        const cleanedText = aiResponseText.replace(/```json/g, "").replace(/```/g, "").trim();
        const result = JSON.parse(cleanedText);

        // If patient info provided, save to log
        if (patientId) {
            await DiagnosisLog.create({
                patient: patientId,
                doctor: req.user._id,
                symptoms,
                aiAnalysis: result
            });
        }

        res.json(result);
    } catch (error) {
        res.status(500).json({ message: "Failed to run AI checker", error: error.message });
    }
};

// @desc    AI Feature 2: Prescription Explanation
// @route   POST /api/ai/explain-prescription
// @access  Private
export const explainPrescription = async (req, res) => {
    const { medicines, includeUrdu } = req.body;

    let prompt = `Prescription Explanation:
Please generate simple explanations, lifestyle recommendations, and preventive advice for these medicines: ${medicines.map(m => m.name + " " + m.dosage).join(", ")}.`;

    if (includeUrdu) {
        prompt += ` Also include an optional Urdu explanation mode section in the response. Provide the complete text in Urdu as well.`;
    }

    try {
        const aiResponseText = await generateGeminiContent(prompt);
        res.json({ explanation: aiResponseText });
    } catch (error) {
        res.status(500).json({ message: "Failed to explain prescription", error: error.message });
    }
};

// @desc    AI Feature 3: Risk Flagging
// @route   POST /api/ai/risk-flagging
// @access  Private (Doctor/Admin)
export const flagRisk = async (req, res) => {
    const { patientId, newDiagnosis } = req.body;

    try {
        const patient = await Patient.findById(patientId);
        if (!patient) return res.status(404).json({ message: "Patient not found" });

        const prompt = `Risk Flagging:
Patient History: ${patient.history.join(", ")}
New Diagnosis: ${newDiagnosis}
Detect any repeated infection patterns, chronic symptoms, and high-risk combinations. Please output a short paragraph flagging any risks.`;

        const aiResponseText = await generateGeminiContent(prompt);
        res.json({ riskFlags: aiResponseText });
    } catch (error) {
        res.status(500).json({ message: "Failed to flag risks", error: error.message });
    }
};

// @desc    AI Feature 4: Predictive Analytics
// @route   GET /api/ai/predictive-analytics
// @access  Private (Admin)
export const predictAnalytics = async (req, res) => {
    // Normally we fetch stats from DB, passing dummy stats here as an example
    const prompt = `Predictive Analytics:
Based on recent trends (1248 patients, mostly viral infections last month), forecast patient load for next month, doctor performance trends, and the most common disease to expect.
Output in clear JSON with keys: 'forecast', 'commonDisease', 'doctorTrends'.`;

    try {
        const aiResponseText = await generateGeminiContent(prompt);
        const cleanedText = aiResponseText.replace(/```json/g, "").replace(/```/g, "").trim();
        const result = JSON.parse(cleanedText);
        res.json(result);
    } catch (error) {
        res.status(500).json({ message: "Failed to generate predictive analytics", error: error.message });
    }
};
