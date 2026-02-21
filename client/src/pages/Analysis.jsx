import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Camera, Upload, Loader2, Sparkles, AlertCircle } from 'lucide-react';

const Analysis = () => {
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const fileInputRef = useRef(null);
    const navigate = useNavigate();

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setPreview(URL.createObjectURL(file));
            setError('');
        }
    };

    const handleAnalyze = async () => {
        if (!preview) {
            setError('Please upload or take a photo first.');
            return;
        }

        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const questionnaire = localStorage.getItem('questionnaire');

            const formData = new FormData();
            if (image) formData.append('image', image);
            formData.append('questionnaire', questionnaire);

            const { data } = await axios.post('http://localhost:5000/api/analysis/analyze', formData, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            });

            localStorage.setItem('latestAnalysis', JSON.stringify(data.data));
            navigate('/routine');
        } catch (err) {
            setError('Analysis failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto py-10 px-4 text-center">
            <h2 className="text-4xl font-bold mb-4 gradient-text">Smart Skin Scan</h2>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
                Upload a clear photo of your face for our rule-based analysis.
                Please ensure good lighting.
            </p>

            <div
                onClick={() => !loading && fileInputRef.current.click()}
                className={`relative aspect-square max-w-sm mx-auto rounded-3xl border-4 border-dashed transition-all flex flex-col items-center justify-center cursor-pointer overflow-hidden ${preview ? 'border-primary-500' : 'border-gray-200 hover:border-primary-400 bg-white'
                    }`}
            >
                <input
                    type="file"
                    hidden
                    ref={fileInputRef}
                    accept="image/*"
                    onChange={handleImageChange}
                />

                {preview ? (
                    <>
                        <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                            <Upload className="text-white" size={48} />
                        </div>
                    </>
                ) : (
                    <div className="text-gray-400 space-y-4">
                        <Camera size={64} className="mx-auto" />
                        <p className="font-medium">Click to Upload Photo</p>
                    </div>
                )}
            </div>

            {error && (
                <div className="flex items-center justify-center gap-2 text-red-500 mt-6 bg-red-50 p-3 rounded-lg">
                    <AlertCircle size={20} />
                    <span>{error}</span>
                </div>
            )}

            <div className="mt-10 flex flex-col gap-4">
                <button
                    onClick={handleAnalyze}
                    disabled={loading}
                    className="bg-primary-600 text-white px-12 py-4 rounded-full text-xl font-bold hover:bg-primary-700 transition-all shadow-xl disabled:opacity-50 flex items-center justify-center gap-3 mx-auto min-w-[280px]"
                >
                    {loading ? (
                        <><Loader2 className="animate-spin" /> Analyzing...</>
                    ) : (
                        <><Sparkles /> Reveal My Routine</>
                    )}
                </button>

                <p className="text-xs text-gray-400 max-w-sm mx-auto mt-4">
                    ⚠️ Lumina provides smart estimations based on heuristic rules.
                    This is not a medical diagnosis. Consult a dermatologist for medical concerns.
                </p>
            </div>
        </div>
    );
};

export default Analysis;
