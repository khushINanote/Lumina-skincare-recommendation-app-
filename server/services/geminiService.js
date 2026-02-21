import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from 'dotenv';

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const generateAIRoutine = async (userProfile, imageAnalysis) => {
    try {
        const model = genAI.getGenerativeModel({
            model: "gemini-1.5-flash",
            generationConfig: {
                temperature: 1.2, // Increased for more variety
                topP: 0.95,
                topK: 40,
                maxOutputTokens: 2048,
            }
        });

        const prompt = `
            As a world-class dermatological expert and cosmetic chemist, draft a PRECISE, HIGHLY-PERSONALIZED skincare routine.
            
            USER PROFILE & CONTEXT:
            - Age Range: ${userProfile.ageRange}
            - Local Climate: ${userProfile.climate}
            - Primary Goal: ${userProfile.mainGoal}
            - Identified Conditions: ${userProfile.conditions.length > 0 ? userProfile.conditions.join(', ') : 'None identified'}
            - Known Allergies/Sensitivities: ${userProfile.allergies.length > 0 ? userProfile.allergies.join(', ') : 'No known allergies'}
            - Skin Sensitivity Level: ${userProfile.sensitivityLevel}
            - Experience with Actives: ${userProfile.experienceLevel}
            - Routine Preference: ${userProfile.preferredRoutineLength}

            MICROSCOPIC IMAGE ANALYSIS (Heuristic Confidence Scores 0-100):
            - Oiliness: ${imageAnalysis.oiliness}% (High score = high sebum production)
            - Dryness: ${imageAnalysis.dryness}% (High score = transepidermal water loss)
            - Redness/Erythema: ${imageAnalysis.redness}% (High score = inflammation/vascularity)
            - Texture/Pores: ${imageAnalysis.texture}% (High score = uneven texture/clogged pores)

            CRITICAL GUIDELINES FOR VARIETY & SPECIFICITY:
            1. DO NOT suggest one-size-fits-all generic products.
            2. Suggest specific ingredient concentrations where appropriate (e.g., "10% Niacinamide Serum" vs just "Niacinamide").
            3. Name the products with focus on their "Active Ingredients" (e.g., "Calming Mugwort & 2% Panthenol Gel Cleanser" or "Microencapsulated Retinol 0.3% Overnight Treatment").
            4. Ensure every single routine reflects the NUANCES of the scores. If Texture is high but Redness is low, prioritize exfoliants. If Redness is high, prioritize Centella/Mugwort/Allantoin.
            5. Incorporate variety in carriers: gels, creams, balms, milks, essences.
            6. Match the length of the routine strictly to the preference: ${userProfile.preferredRoutineLength}.

            SAFETY & EXCLUSION RATIONALE (EXTREMELY IMPORTANT):
            7. For every product, use the "safetyNotes" field to EXPLICITLY state why certain common ingredients were EXCLUDED based on the user's profile.
            8. Example: "Excluded fragrance and essential oils as they will not suit your ${userProfile.sensitivityLevel} skin and may trigger your ${userProfile.allergies.length > 0 ? userProfile.allergies.join(', ') : 'skin sensitivity'}."
            9. If a user is allergic to something, explain that the suggested product is a safe alternative that avoids that specific allergen.
            10. Don't just give safety tips; explain the INTELLIGENT CHOICE of the product relative to their skin's needs and risks.

            RETURN ONLY A VALID JSON OBJECT:
            {
                "morning": [
                    { "step": 1, "category": "...", "name": "...", "purpose": "...", "applicationGuide": "...", "frequency": "...", "safetyNotes": "NOTICE: [Detail what was avoided for you and why] | [Technical usage tip]" }
                ],
                "night": [
                    { "step": 1, "category": "...", "name": "...", "purpose": "...", "applicationGuide": "...", "frequency": "...", "safetyNotes": "NOTICE: [Detail what was avoided for you and why] | [Technical usage tip]" }
                ],
                "weekly": [
                    { "category": "...", "name": "...", "purpose": "...", "applicationGuide": "...", "frequency": "...", "safetyNotes": "NOTICE: [Detail what was avoided for you and why] | [Technical usage tip]" }
                ]
            }
        `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (!jsonMatch) throw new Error("AI failed to return valid JSON");

        return JSON.parse(jsonMatch[0]);
    } catch (err) {
        console.error('Gemini AI Generation Error:', err);
        throw err;
    }
};
