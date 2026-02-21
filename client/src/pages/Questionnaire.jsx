import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ArrowRight, ArrowLeft, Camera } from 'lucide-react';

const steps = [
    "Basic Info",
    "Environment",
    "Conditions",
    "Allergies",
    "Lifestyle"
];

const Questionnaire = () => {
    const [currentStep, setCurrentStep] = useState(0);
    const [formData, setFormData] = useState({
        ageRange: '',
        climate: '',
        sensitivityLevel: 'Not sensitive',
        conditions: [],
        allergies: [],
        otherAllergies: '',
        budget: 'Medium',
        preferredRoutineLength: 'Moderate',
        mainGoal: '',
        experienceLevel: 'Beginner'
    });

    const navigate = useNavigate();

    const handleNext = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            localStorage.setItem('questionnaire', JSON.stringify(formData));
            navigate('/analysis');
        }
    };

    const handlePrev = () => {
        if (currentStep > 0) setCurrentStep(currentStep - 1);
    };

    const toggleCondition = (condition) => {
        setFormData(prev => ({
            ...prev,
            conditions: prev.conditions.includes(condition)
                ? prev.conditions.filter(c => c !== condition)
                : [...prev.conditions, condition]
        }));
    };

    const toggleAllergy = (allergy) => {
        setFormData(prev => ({
            ...prev,
            allergies: prev.allergies.includes(allergy)
                ? prev.allergies.filter(a => a !== allergy)
                : [...prev.allergies, allergy]
        }));
    };

    return (
        <div className="max-w-2xl mx-auto py-10">
            {/* Progress Bar */}
            <div className="flex justify-between mb-12">
                {steps.map((step, index) => (
                    <div key={step} className="flex flex-col items-center flex-1">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-all ${index <= currentStep ? 'bg-primary-600 text-white shadow-lg' : 'bg-gray-200 text-gray-400'
                            }`}>
                            {index < currentStep ? <Check size={20} /> : index + 1}
                        </div>
                        <span className={`text-xs font-medium ${index <= currentStep ? 'text-primary-600' : 'text-gray-400'}`}>
                            {step}
                        </span>
                        {index < steps.length - 1 && (
                            <div className={`h-1 w-full mt-5 absolute -z-10 ${index < currentStep ? 'bg-primary-600' : 'bg-gray-200'}`} />
                        )}
                    </div>
                ))}
            </div>

            <div className="glass-card p-8 min-h-[400px] flex flex-col justify-between">
                <div>
                    {currentStep === 0 && (
                        <div className="space-y-6">
                            <h3 className="text-2xl font-bold text-gray-800">Tell us about you</h3>
                            <div>
                                <label className="block text-gray-600 mb-3">What is your age range?</label>
                                <div className="grid grid-cols-2 gap-3">
                                    {['Under 18', '18–24', '25–30', '30+'].map(age => (
                                        <button
                                            key={age}
                                            onClick={() => setFormData({ ...formData, ageRange: age })}
                                            className={`p-3 rounded-xl border-2 transition-all ${formData.ageRange === age ? 'border-primary-600 bg-primary-50 text-primary-700' : 'border-gray-100'
                                                }`}
                                        >
                                            {age}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <label className="block text-gray-600 mb-3">Main skin goal?</label>
                                <select
                                    className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-primary-400"
                                    value={formData.mainGoal}
                                    onChange={(e) => setFormData({ ...formData, mainGoal: e.target.value })}
                                >
                                    <option value="">Select a goal</option>
                                    {['Clear acne', 'Glow & hydration', 'Oil control', 'Anti-aging', 'Even skin tone'].map(goal => (
                                        <option key={goal} value={goal}>{goal}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    )}

                    {currentStep === 1 && (
                        <div className="space-y-6">
                            <h3 className="text-2xl font-bold text-gray-800">Your environment</h3>
                            <div>
                                <label className="block text-gray-600 mb-3">Climate description?</label>
                                <div className="grid grid-cols-2 gap-3">
                                    {['Hot & humid', 'Hot & dry', 'Cold', 'Moderate'].map(c => (
                                        <button
                                            key={c}
                                            onClick={() => setFormData({ ...formData, climate: c })}
                                            className={`p-3 rounded-xl border-2 transition-all ${formData.climate === c ? 'border-primary-600 bg-primary-50 text-primary-700' : 'border-gray-100'
                                                }`}
                                        >
                                            {c}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {currentStep === 2 && (
                        <div className="space-y-6">
                            <h3 className="text-2xl font-bold text-gray-800">Skin conditions</h3>
                            <div className="grid grid-cols-2 gap-3">
                                {['Acne', 'Eczema', 'Rosacea', 'Hyperpigmentation', 'None'].map(c => (
                                    <button
                                        key={c}
                                        onClick={() => toggleCondition(c)}
                                        className={`p-3 rounded-xl border-2 transition-all ${formData.conditions.includes(c) ? 'border-primary-600 bg-primary-50 text-primary-700' : 'border-gray-100'
                                            }`}
                                    >
                                        {c}
                                    </button>
                                ))}
                            </div>
                            <div>
                                <label className="block text-gray-600 mb-3 text-sm">Sensitivity</label>
                                <input
                                    type="range" min="0" max="2" step="1"
                                    className="w-full accent-primary-600"
                                    onChange={(e) => {
                                        const levels = ['Not sensitive', 'Slightly sensitive', 'Very sensitive'];
                                        setFormData({ ...formData, sensitivityLevel: levels[e.target.value] });
                                    }}
                                />
                                <div className="flex justify-between text-xs text-gray-500 mt-2">
                                    <span>None</span>
                                    <span>Slight</span>
                                    <span>High</span>
                                </div>
                            </div>
                        </div>
                    )}

                    {currentStep === 3 && (
                        <div className="space-y-6">
                            <h3 className="text-2xl font-bold text-gray-800">Safety First</h3>
                            <p className="text-sm text-gray-500">Select any ingredients you are allergic to or want to avoid.</p>
                            <div className="grid grid-cols-2 gap-3">
                                {['Fragrance', 'Alcohol', 'Essential oils', 'Parabens', 'Sulfates', 'Retinoids'].map(a => (
                                    <button
                                        key={a}
                                        onClick={() => toggleAllergy(a)}
                                        className={`p-3 rounded-xl border-2 transition-all ${formData.allergies.includes(a) ? 'border-primary-600 bg-primary-50 text-primary-700' : 'border-gray-100'
                                            }`}
                                    >
                                        {a}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {currentStep === 4 && (
                        <div className="space-y-6">
                            <h3 className="text-2xl font-bold text-gray-800">Routine Preferences</h3>
                            <div className="space-y-4">
                                <label className="block text-gray-600">Preferred Routine Length</label>
                                <div className="flex gap-4">
                                    {['Minimal', 'Moderate', 'Detailed'].map(l => (
                                        <button
                                            key={l}
                                            onClick={() => setFormData({ ...formData, preferredRoutineLength: l })}
                                            className={`flex-1 p-3 rounded-xl border-2 transition-all ${formData.preferredRoutineLength === l ? 'border-primary-600 bg-primary-50 text-primary-700' : 'border-gray-100'
                                                }`}
                                        >
                                            {l}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="space-y-4">
                                <label className="block text-gray-600">Experience Level</label>
                                <div className="flex gap-4">
                                    {['Beginner', 'Experienced'].map(e => (
                                        <button
                                            key={e}
                                            onClick={() => setFormData({ ...formData, experienceLevel: e })}
                                            className={`flex-1 p-3 rounded-xl border-2 transition-all ${formData.experienceLevel === e ? 'border-primary-600 bg-primary-50 text-primary-700' : 'border-gray-100'
                                                }`}
                                        >
                                            {e}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex justify-between mt-8 border-t pt-6">
                    <button
                        onClick={handlePrev}
                        disabled={currentStep === 0}
                        className="flex items-center gap-2 text-gray-500 hover:text-gray-700 disabled:opacity-30"
                    >
                        <ArrowLeft size={18} /> Back
                    </button>
                    <button
                        onClick={handleNext}
                        disabled={currentStep === 0 && !formData.ageRange}
                        className="flex items-center gap-2 bg-primary-600 text-white px-8 py-3 rounded-full font-bold hover:bg-primary-700 transition-all shadow-md disabled:opacity-50"
                    >
                        {currentStep === steps.length - 1 ? "Finish" : "Next"} <ArrowRight size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Questionnaire;
