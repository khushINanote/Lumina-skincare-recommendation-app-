/**
 * Core Rule-Based Recommendation Engine
 * Generates Morning and Night routines based on user data
 */

const PRODUCTS = {
    CLEANSER: {
        gentle: { name: 'Gentle Milk Cleanser', purpose: 'Cleanses without stripping moisture', instructions: 'Massage onto dry skin, then rinse' },
        foaming: { name: 'Foaming Oil Control Cleanser', purpose: 'Removes excess oil and impurities', instructions: 'Lather with water and massage' },
        hydrating: { name: 'Hydrating Cream Cleanser', purpose: 'Restores moisture while cleaning', instructions: 'Apply to damp skin and rinse' }
    },
    TONER: {
        calming: { name: 'Centella Calming Toner', purpose: 'Soothes redness and irritation', instructions: 'Pat gently onto skin' },
        exfoliating: { name: 'BHA Exfoliating Liquid', purpose: 'Clears pores and texture', instructions: 'Apply with cotton pad 2x weekly' },
        hydrating: { name: 'Hyaluronic Acid Toner', purpose: 'Deeply hydrates and plumps', instructions: 'Press into damp skin' }
    },
    SERUM: {
        vitaminC: { name: 'Stable Vitamin C Serum', purpose: 'Brightens and protects from pollution', instructions: 'Apply 3-4 drops and pat' },
        niacinamide: { name: 'Niacinamide 10% Serum', purpose: 'Controls oil and minimizes pores', instructions: 'Apply to T-zone and oily areas' },
        hyaluronic: { name: 'Multi-Molecular HA Serum', purpose: 'Binds moisture to the skin', instructions: 'Apply to damp skin' },
        retinol: { name: '0.2% Beginner Retinol', purpose: 'Anti-aging and skin renewal', instructions: 'Use pea-sized amount at night only' }
    },
    MOISTURIZER: {
        lightweight: { name: 'Oil-Free Water Gel', purpose: 'Hydrates without heavy feel', instructions: 'Apply evenly after serums' },
        rich: { name: 'Ceramide Barrier Cream', purpose: 'Locks in moisture and repairs barrier', instructions: 'Warm between fingers and press in' },
        soothing: { name: 'Cica Soothing Cream', purpose: 'Calms inflammation and seals hydration', instructions: 'Apply as final step before SPF' }
    },
    SUNSCREEN: {
        mineral: { name: 'SPF 50 Mineral Sunscreen', purpose: 'Protects from UV damage', instructions: 'Apply two-finger lengths daily' },
        hybrid: { name: 'SPF 50+ Invisible Gel', purpose: 'Feather-light UV protection', instructions: 'Apply after moisturizer in AM' }
    }
};

export const generateRoutine = (profile, analysis) => {
    const { questionnaire } = profile;
    const { imageAnalysis } = analysis;
    const allergies = questionnaire.allergies || [];

    const morning = [];
    const night = [];
    const weekly = [];

    // Determine skin type indicators
    const isOily = questionnaire.mainGoal === 'Oil control' || imageAnalysis.oiliness > 60;
    const isDry = imageAnalysis.dryness > 60 || questionnaire.climate === 'Hot & dry';
    const isSensitive = questionnaire.sensitivityLevel === 'Very sensitive';
    const hasAcne = questionnaire.conditions.includes('Acne');
    const isBeginner = questionnaire.experienceLevel === 'Beginner';

    // 1. MORNING ROUTINE

    // Step 1: Cleanser
    morning.push({
        step: 1,
        category: 'Cleanser',
        ... (isOily ? PRODUCTS.CLEANSER.foaming : PRODUCTS.CLEANSER.gentle),
        frequency: 'Daily',
        applicationGuide: 'Take a pea-sized amount, massage for 60 seconds, rinse with lukewarm water.',
        safetyNotes: 'Avoid hot water as it strips natural oils.'
    });

    // Step 2: Toner (Optional if detailed/moderate)
    if (['Moderate', 'Detailed'].includes(questionnaire.preferredRoutineLength)) {
        morning.push({
            step: 2,
            category: 'Toner',
            ... (imageAnalysis.redness > 50 ? PRODUCTS.TONER.calming : PRODUCTS.TONER.hydrating),
            frequency: 'Daily',
            applicationGuide: 'Pour a small amount into palms and press gently onto damp skin.',
            safetyNotes: 'Do not use if skin feels stinging.'
        });
    }

    // Step 3: Serum
    if (questionnaire.mainGoal === 'Glow & hydration' && !allergies.includes('Vitamin C')) {
        morning.push({
            step: morning.length + 1,
            category: 'Serum',
            ...PRODUCTS.SERUM.vitaminC,
            frequency: 'Daily',
            applicationGuide: 'Apply 3 drops to face. Wait 30 seconds before next step.',
            safetyNotes: 'Always follow with sunscreen when using active serums.'
        });
    } else if (isOily && !allergies.includes('Niacinamide')) {
        morning.push({
            step: morning.length + 1,
            category: 'Serum',
            ...PRODUCTS.SERUM.niacinamide,
            frequency: 'Daily',
            applicationGuide: 'Apply to T-zone and areas with visible pores.',
            safetyNotes: 'Can be used both AM and PM.'
        });
    }

    // Step 4: Moisturizer
    morning.push({
        step: morning.length + 1,
        category: 'Moisturizer',
        ... (isOily ? PRODUCTS.MOISTURIZER.lightweight : PRODUCTS.MOISTURIZER.rich),
        frequency: 'Daily',
        applicationGuide: 'Apply evenly. Use a bit more on dry patches.',
        safetyNotes: 'Apply while skin is still slightly damp from previous steps.'
    });

    // Step 5: Sunscreen (MANDATORY)
    morning.push({
        step: morning.length + 1,
        category: 'Sunscreen',
        ... (isSensitive ? PRODUCTS.SUNSCREEN.mineral : PRODUCTS.SUNSCREEN.hybrid),
        frequency: 'Daily',
        applicationGuide: 'Apply two-finger lengths to face and neck. Reapply every 4 hours if outdoors.',
        safetyNotes: 'The most important step for anti-aging and skin health. Do not skip.'
    });

    // 2. NIGHT ROUTINE

    // Step 1: Cleanser
    night.push({
        step: 1,
        category: 'Cleanser',
        ... (isOily ? PRODUCTS.CLEANSER.foaming : PRODUCTS.CLEANSER.hydrating),
        frequency: 'Daily',
        applicationGuide: 'Double cleanse if wearing makeup or heavy sunscreen.',
        safetyNotes: 'Ensures all pollutants from the day are removed.'
    });

    // Step 2: Active (Targeted)
    if (questionnaire.mainGoal === 'Anti-aging' && !isSensitive && !allergies.includes('Retinoids')) {
        night.push({
            step: 2,
            category: 'Active',
            ...PRODUCTS.SERUM.retinol,
            frequency: isBeginner ? 'Every 3 days' : 'Every other night',
            applicationGuide: 'Use a pea-sized amount on DRY skin. Avoid eye area.',
            safetyNotes: 'Beginners: "Sandwich" between moisturizer layers if irritation occurs.'
        });
    } else if (hasAcne && !allergies.includes('BHA')) {
        night.push({
            step: 2,
            category: 'Toner/Active',
            ...PRODUCTS.TONER.exfoliating,
            frequency: '3 times a week',
            applicationGuide: 'Apply to affected areas or whole face using a cotton pad.',
            safetyNotes: 'Might cause slight purging. Do not over-exfoliate.'
        });
    }

    // Step 3: Moisturizer
    night.push({
        step: night.length + 1,
        category: 'Moisturizer',
        ... (isSensitive || isDry ? PRODUCTS.MOISTURIZER.rich : PRODUCTS.MOISTURIZER.soothing),
        frequency: 'Daily',
        applicationGuide: 'Massage gently in upward motions.',
        safetyNotes: "Night is when your skin repairs itself; don't skip hydration."
    });

    return { morning, night, weekly };
};
