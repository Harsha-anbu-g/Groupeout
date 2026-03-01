import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../api';
import { SPORTS } from '../utils';

export default function Onboarding() {
    const [step, setStep] = useState(1);
    const [selectedSports, setSelectedSports] = useState(new Set());
    const [city, setCity] = useState('');
    const [area, setArea] = useState('');
    const [bio, setBio] = useState('');
    const [loading, setLoading] = useState(false);
    const { refreshProfile } = useAuth();
    const navigate = useNavigate();

    const toggleSport = (key) => {
        setSelectedSports(prev => {
            const next = new Set(prev);
            if (next.has(key)) next.delete(key);
            else next.add(key);
            return next;
        });
    };

    const handleFinish = async () => {
        setLoading(true);
        try {
            await api.updateProfile({
                interests: Array.from(selectedSports),
                city,
                area,
                bio,
            });
            await refreshProfile();
            navigate('/dashboard');
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="onboarding-page">
            <div className="onboarding-card glass-card animate-in">
                <div className="step-indicator">
                    <div className={`step-dot ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`} />
                    <div className={`step-dot ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`} />
                    <div className={`step-dot ${step >= 3 ? 'active' : ''}`} />
                </div>

                {step === 1 && (
                    <>
                        <h1>What do you love to play?</h1>
                        <p className="subtitle">Select the sports you're interested in</p>
                        <div className="sports-grid">
                            {SPORTS.map(sport => (
                                <div
                                    key={sport.key}
                                    className={`sport-select-card ${selectedSports.has(sport.key) ? 'selected' : ''}`}
                                    onClick={() => toggleSport(sport.key)}
                                >
                                    <span className="sport-icon">{sport.icon}</span>
                                    <span>{sport.label}</span>
                                </div>
                            ))}
                        </div>
                        <button
                            className="btn btn-primary"
                            style={{ width: '100%' }}
                            onClick={() => setStep(2)}
                            disabled={selectedSports.size === 0}
                        >
                            Continue ({selectedSports.size} selected)
                        </button>
                    </>
                )}

                {step === 2 && (
                    <>
                        <h1>Where are you located?</h1>
                        <p className="subtitle">This helps us find players near you</p>
                        <div className="form-group">
                            <label htmlFor="onb-city">City</label>
                            <input
                                id="onb-city"
                                type="text"
                                className="form-input"
                                value={city}
                                onChange={(e) => setCity(e.target.value)}
                                placeholder="e.g. New York"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="onb-area">Neighborhood / Area</label>
                            <input
                                id="onb-area"
                                type="text"
                                className="form-input"
                                value={area}
                                onChange={(e) => setArea(e.target.value)}
                                placeholder="e.g. Manhattan"
                            />
                        </div>
                        <div style={{ display: 'flex', gap: 12 }}>
                            <button className="btn btn-secondary" onClick={() => setStep(1)}>Back</button>
                            <button
                                className="btn btn-primary"
                                style={{ flex: 1 }}
                                onClick={() => setStep(3)}
                                disabled={!city}
                            >
                                Continue
                            </button>
                        </div>
                    </>
                )}

                {step === 3 && (
                    <>
                        <h1>Tell us about yourself</h1>
                        <p className="subtitle">A short bio helps others know you better</p>
                        <div className="form-group">
                            <label htmlFor="onb-bio">Bio</label>
                            <textarea
                                id="onb-bio"
                                className="form-input"
                                value={bio}
                                onChange={(e) => setBio(e.target.value)}
                                placeholder="I love playing chess and cricket on weekends..."
                                rows={4}
                            />
                        </div>
                        <div style={{ display: 'flex', gap: 12 }}>
                            <button className="btn btn-secondary" onClick={() => setStep(2)}>Back</button>
                            <button
                                className="btn btn-primary"
                                style={{ flex: 1 }}
                                onClick={handleFinish}
                                disabled={loading}
                            >
                                {loading ? 'Setting up...' : '🎉 Start Playing!'}
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
