import express from 'express';
import multer from 'multer';
import { protect } from '../middleware/authMiddleware.js';
import { analyzeImage } from '../services/imageAnalysis.js';
import { generateRoutine } from '../utils/recommendationEngine.js';
import { generateAIRoutine } from '../services/geminiService.js';
import Analysis from '../models/Analysis.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// Create or update skincare analysis
router.post('/analyze', protect, upload.single('image'), async (req, res) => {
    try {
        const questionnaire = JSON.parse(req.body.questionnaire);
        let imageAnalysis = { oiliness: 50, dryness: 50, redness: 20, texture: 30 }; // Defaults

        if (req.file) {
            imageAnalysis = await analyzeImage(req.file.buffer);
        }

        let routine;
        // Try to use Gemini AI if API key is present
        if (process.env.GEMINI_API_KEY) {
            try {
                console.log('Using Gemini AI for routine generation...');
                routine = await generateAIRoutine(questionnaire, imageAnalysis);
            } catch (aiErr) {
                console.error('AI generation failed, falling back to rule-based engine:', aiErr);
                routine = generateRoutine({ questionnaire }, { imageAnalysis });
            }
        } else {
            console.log('No GEMINI_API_KEY found, using rule-based engine.');
            routine = generateRoutine({ questionnaire }, { imageAnalysis });
        }

        const newAnalysis = await Analysis.create({
            user: req.user._id,
            questionnaire,
            imageAnalysis: {
                ...imageAnalysis,
                imageUrl: req.file ? `uploads/${Date.now()}-${req.file.originalname}` : ''
            },
            routine
        });

        res.status(201).json({
            status: 'success',
            data: newAnalysis
        });
    } catch (err) {
        console.error('Analysis Route Error:', err);
        res.status(400).json({
            status: 'fail',
            message: err.message
        });
    }
});

// Get user's latest analysis
router.get('/latest', protect, async (req, res) => {
    try {
        const analysis = await Analysis.findOne({ user: req.user._id }).sort({ createdAt: -1 });

        if (!analysis) {
            return res.status(404).json({
                status: 'fail',
                message: 'No analysis found for this user.'
            });
        }

        res.status(200).json({
            status: 'success',
            data: analysis
        });
    } catch (err) {
        res.status(400).json({
            status: 'fail',
            message: err.message
        });
    }
});

export default router;
