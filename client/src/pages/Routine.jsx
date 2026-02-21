import React, { useEffect, useState } from 'react';
import { Sun, Moon, Calendar, AlertTriangle, Droplets, Thermometer, ShieldCheck } from 'lucide-react';

const Routine = () => {
    const [analysis, setAnalysis] = useState(null);
    const [activeTab, setActiveTab] = useState('morning');

    useEffect(() => {
        const data = localStorage.getItem('latestAnalysis');
        if (data) {
            setAnalysis(JSON.parse(data));
        }
    }, []);

    if (!analysis) return (
        <div className="flex items-center justify-center h-screen text-gray-400 text-xl">
            No routine found. Please complete the analysis.
        </div>
    );

    const { routine, imageAnalysis, questionnaire } = analysis;

    const getMetricColor = (val) => {
        if (val > 60) return 'text-red-500';
        if (val > 30) return 'text-amber-500';
        return 'text-green-500';
    };

    return (
        <div className="max-w-4xl mx-auto py-10 px-4 pb-20">
            <header className="mb-12">
                <h1 className="text-4xl font-bold mb-4 gradient-text">Your Personalized Guide</h1>
                <p className="text-gray-600">Based on your {questionnaire.mainGoal.toLowerCase()} goal and skin analysis.</p>
            </header>

            {/* Skin Indicators */}
            <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                {[
                    { icon: <Droplets />, label: 'Oiliness', val: imageAnalysis.oiliness },
                    { icon: <Thermometer />, label: 'Redness', val: imageAnalysis.redness },
                    { icon: <Droplets />, label: 'Texture', val: imageAnalysis.texture },
                    { icon: <ShieldCheck />, label: 'Hydration', val: 100 - imageAnalysis.dryness }
                ].map(item => (
                    <div key={item.label} className="glass-card p-6 flex flex-col items-center">
                        <div className="text-primary-500 mb-3">{item.icon}</div>
                        <span className="text-gray-500 text-sm mb-1">{item.label}</span>
                        <span className={`text-2xl font-bold ${getMetricColor(item.val)}`}>{item.val}%</span>
                    </div>
                ))}
            </section>

            {/* Routine Tabs */}
            <div className="flex gap-2 mb-8 bg-gray-100 p-1 rounded-2xl">
                <button
                    onClick={() => setActiveTab('morning')}
                    className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl font-bold transition-all ${activeTab === 'morning' ? 'bg-white shadow-md text-primary-600' : 'text-gray-500'
                        }`}
                >
                    <Sun size={20} /> Morning
                </button>
                <button
                    onClick={() => setActiveTab('night')}
                    className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl font-bold transition-all ${activeTab === 'night' ? 'bg-white shadow-md text-primary-600' : 'text-gray-500'
                        }`}
                >
                    <Moon size={20} /> Night
                </button>
            </div>

            {/* Step Cards */}
            <div className="space-y-6">
                {routine[activeTab].map((step, idx) => (
                    <div key={idx} className="glass-card p-8 flex flex-col md:flex-row gap-8 relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-2 h-full bg-primary-500 opacity-20 group-hover:opacity-100 transition-opacity" />

                        <div className="flex-shrink-0">
                            <div className="w-16 h-16 rounded-2xl bg-primary-50 text-primary-600 flex items-center justify-center text-3xl font-black">
                                {step.step}
                            </div>
                        </div>

                        <div className="flex-grow">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <span className="text-primary-600 font-bold text-sm uppercase tracking-wider">{step.category}</span>
                                    <h3 className="text-2xl font-bold text-gray-800">{step.name}</h3>
                                </div>
                                <span className="bg-gray-100 px-3 py-1 rounded-full text-xs font-semibold text-gray-500">{step.frequency}</span>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <h4 className="font-bold text-gray-700 text-sm mb-2 flex items-center gap-2">
                                        <ShieldCheck size={16} /> Purpose
                                    </h4>
                                    <p className="text-gray-600 leading-relaxed">{step.purpose}</p>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-700 text-sm mb-2 flex items-center gap-2">
                                        <Droplets size={16} /> Application Guide
                                    </h4>
                                    <p className="text-gray-600 leading-relaxed">{step.applicationGuide}</p>
                                </div>
                            </div>

                            {step.safetyNotes && (
                                <div className="mt-6 flex gap-3 p-4 rounded-xl bg-primary-50/50 border border-primary-100 text-primary-800 text-sm">
                                    <AlertTriangle size={18} className="flex-shrink-0 text-primary-600" />
                                    <p>{step.safetyNotes}</p>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Global Warnings */}
            <footer className="mt-16 p-8 rounded-3xl bg-amber-50 border border-amber-100">
                <h4 className="flex items-center gap-2 text-amber-800 font-bold mb-4">
                    <AlertTriangle /> Important Safety Information
                </h4>
                <ul className="text-amber-700 text-sm space-y-3 list-disc pl-5">
                    <li><strong>Patch Test:</strong> Always test new products on a small patch of skin for 24-48 hours.</li>
                    <li><strong>SPF is Mandatory:</strong> If you use any actives (Vitamin C, Retinol), sunscreen is non-negotiable.</li>
                    <li><strong>Consistency:</strong> Results typically take 4-12 weeks of consistent use to appear.</li>
                    <li><strong>Discontinue Use:</strong> Stop immediately if you experience persistent burning, itching, or peeling.</li>
                </ul>
            </footer>
        </div>
    );
};

export default Routine;
