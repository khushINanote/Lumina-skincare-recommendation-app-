import mongoose from 'mongoose';

const analysisSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    // Questionnaire responses
    questionnaire: {
        ageRange: String,
        climate: String,
        sensitivityLevel: String,
        conditions: [String],
        allergies: [String],
        otherAllergies: String,
        budget: String,
        preferredRoutineLength: String,
        mainGoal: String,
        experienceLevel: String
    },
    // Derived from image
    imageAnalysis: {
        imageUrl: String,
        oiliness: Number, // 0-100
        dryness: Number, // 0-100
        redness: Number, // 0-100
        texture: Number, // 0-100
        timestamp: {
            type: Date,
            default: Date.now
        }
    },
    // Resulting routine
    routine: {
        morning: [{
            step: Number,
            category: String,
            name: String,
            purpose: String,
            applicationGuide: String,
            frequency: String,
            safetyNotes: String
        }],
        night: [{
            step: Number,
            category: String,
            name: String,
            purpose: String,
            applicationGuide: String,
            frequency: String,
            safetyNotes: String
        }],
        weekly: [{
            category: String,
            purpose: String,
            applicationGuide: String,
            frequency: String,
            safetyNotes: String
        }]
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

export default mongoose.model('Analysis', analysisSchema);
