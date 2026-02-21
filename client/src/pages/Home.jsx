import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, ShieldCheck, Heart, Zap, User } from 'lucide-react';

const Home = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    return (
        <div className="flex flex-col items-center pt-20 pb-20">
            {/* Hero Section */}
            <div className="text-center max-w-3xl px-4 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 text-primary-600 font-semibold mb-8 border border-primary-100">
                    <Sparkles size={18} />
                    <span>Intelligent Skincare Analysis</span>
                </div>

                {user ? (
                    <h1 className="text-5xl md:text-6xl font-black mb-8 leading-tight tracking-tight">
                        Welcome back, <br />
                        <span className="gradient-text">{user.name}</span>
                    </h1>
                ) : (
                    <h1 className="text-6xl md:text-7xl font-black mb-8 leading-tight tracking-tight">
                        Reveal Your <br />
                        <span className="gradient-text">True Radiance</span>
                    </h1>
                )}

                <p className="text-xl text-gray-500 mb-10 leading-relaxed font-medium">
                    Lumina combines rule-based heuristics with expert knowledge to draft your perfect morning and night routine. Simple, data-driven, and tailored to you.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                        onClick={() => navigate(user ? '/questionnaire' : '/signup')}
                        className="group relative bg-primary-600 text-white px-10 py-5 rounded-full text-xl font-bold hover:bg-primary-700 transition-all shadow-xl hover:shadow-primary-300/40 flex items-center justify-center gap-3"
                    >
                        {user ? 'New Analysis' : 'Start Analysis'}
                        <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                    </button>

                    {user && (
                        <button
                            onClick={() => navigate('/routine')}
                            className="bg-white text-gray-700 border-2 border-gray-100 px-10 py-5 rounded-full text-xl font-bold hover:bg-gray-50 transition-all flex items-center justify-center gap-3"
                        >
                            View Routine
                        </button>
                    )}
                </div>
            </div>

            {/* Features */}
            <div className="grid md:grid-cols-3 gap-8 mt-32 max-w-6xl w-full px-4">
                {[
                    {
                        icon: <ShieldCheck className="text-primary-600" size={32} />,
                        title: "Rule-Based Insight",
                        description: "No black boxes. Our system uses clear, deterministic rules to evaluate your skin health."
                    },
                    {
                        icon: <Zap className="text-primary-600" size={32} />,
                        title: "Safety First",
                        description: "We automatically flag ingredient conflicts and ensure your routine is beginner-safe."
                    },
                    {
                        icon: <Heart className="text-primary-600" size={32} />,
                        title: "Tailored to You",
                        description: "Climate, age, diet, and goals—everything is factored into your final routine."
                    }
                ].map((feat, i) => (
                    <div key={i} className="glass-card p-10 hover:translate-y--2 transition-all">
                        <div className="mb-6 bg-primary-50 w-16 h-16 rounded-2xl flex items-center justify-center">
                            {feat.icon}
                        </div>
                        <h3 className="text-2xl font-bold mb-4">{feat.title}</h3>
                        <p className="text-gray-500 leading-relaxed font-medium">{feat.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Home;
