import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import { SPORTS } from '../utils';
import { useAuth } from '../context/AuthContext';

export default function CreateActivity() {
    const { user } = useAuth();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [sport, setSport] = useState('');
    const [location, setLocation] = useState('');
    const [city, setCity] = useState(user?.city || '');
    const [dateTime, setDateTime] = useState('');
    const [maxPlayers, setMaxPlayers] = useState(2);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const activity = await api.createActivity({
                title,
                description,
                sport,
                location,
                city,
                dateTime: new Date(dateTime).toISOString().replace('Z', ''),
                maxPlayers: parseInt(maxPlayers),
            });
            navigate(`/activity/${activity.id}`);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="create-page animate-in">
            <div className="page-header">
                <h1 className="page-title">🎯 Create Activity</h1>
                <p className="page-subtitle">Post a game and let players find you</p>
            </div>

            <div className="create-form glass-card">
                {error && <div className="error-message">{error}</div>}
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="create-title">Title</label>
                        <input
                            id="create-title"
                            type="text"
                            className="form-input"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="e.g. Weekend Cricket Match"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="create-sport">Sport</label>
                        <select
                            id="create-sport"
                            className="form-input"
                            value={sport}
                            onChange={(e) => setSport(e.target.value)}
                            required
                        >
                            <option value="">Select a sport</option>
                            {SPORTS.map(s => (
                                <option key={s.key} value={s.key}>{s.icon} {s.label}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="create-desc">Description</label>
                        <textarea
                            id="create-desc"
                            className="form-input"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Tell players what to expect..."
                            rows={3}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="create-location">Location</label>
                        <input
                            id="create-location"
                            type="text"
                            className="form-input"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            placeholder="e.g. Central Park, Chess area"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="create-city">City</label>
                        <input
                            id="create-city"
                            type="text"
                            className="form-input"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            placeholder="e.g. New York"
                        />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                        <div className="form-group">
                            <label htmlFor="create-datetime">Date & Time</label>
                            <input
                                id="create-datetime"
                                type="datetime-local"
                                className="form-input"
                                value={dateTime}
                                onChange={(e) => setDateTime(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="create-max">Max Players</label>
                            <input
                                id="create-max"
                                type="number"
                                className="form-input"
                                value={maxPlayers}
                                onChange={(e) => setMaxPlayers(e.target.value)}
                                min={2}
                                max={100}
                                required
                            />
                        </div>
                    </div>

                    {sport && (
                        <div style={{ padding: 16, background: 'var(--bg-glass)', borderRadius: 'var(--radius-md)', marginBottom: 20, border: '1px solid var(--border-color)' }}>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 4 }}>💡 Tip</div>
                            <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                {sport === 'CHESS' && 'Chess is usually 2 players. Set max to 2 for a 1v1 match.'}
                                {sport === 'CRICKET' && 'A full cricket match needs 22 players (11 per team). Adjust based on your format!'}
                                {sport === 'BADMINTON' && 'Singles needs 2 players, doubles needs 4. Set max accordingly.'}
                                {sport === 'FOOTBALL' && 'A standard football match needs 22 players. 5-a-side needs 10.'}
                                {sport === 'BASKETBALL' && 'A pickup game typically needs 10 players (5v5).'}
                                {sport === 'TENNIS' && 'Singles needs 2 players, doubles needs 4.'}
                                {sport === 'VOLLEYBALL' && 'A full volleyball game needs 12 players (6v6).'}
                                {!['CHESS', 'CRICKET', 'BADMINTON', 'FOOTBALL', 'BASKETBALL', 'TENNIS', 'VOLLEYBALL'].includes(sport) && 'Set the max players based on your activity needs.'}
                            </div>
                        </div>
                    )}

                    <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }} disabled={loading}>
                        {loading ? 'Creating...' : '🚀 Create Activity'}
                    </button>
                </form>
            </div>
        </div>
    );
}
