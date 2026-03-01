import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../api';
import { SPORTS, getSportInfo, getInitials } from '../utils';

export default function Profile() {
    const { user, refreshProfile, logout } = useAuth();
    const [editing, setEditing] = useState(false);
    const [fullName, setFullName] = useState(user?.fullName || '');
    const [bio, setBio] = useState(user?.bio || '');
    const [city, setCity] = useState(user?.city || '');
    const [area, setArea] = useState(user?.area || '');
    const [interests, setInterests] = useState(new Set(user?.interests || []));
    const [saving, setSaving] = useState(false);

    const toggleSport = (key) => {
        setInterests(prev => {
            const next = new Set(prev);
            if (next.has(key)) next.delete(key);
            else next.add(key);
            return next;
        });
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            await api.updateProfile({
                fullName,
                bio,
                city,
                area,
                interests: Array.from(interests),
            });
            await refreshProfile();
            setEditing(false);
        } catch (err) {
            console.error(err);
        } finally {
            setSaving(false);
        }
    };

    if (!user) return null;

    const userInterests = user.interests instanceof Set ? Array.from(user.interests) : (user.interests || []);

    return (
        <div className="profile-page animate-in">
            <div className="profile-header">
                <div className="profile-avatar-large">{getInitials(user.fullName)}</div>
                <div className="profile-info">
                    <h1>{user.fullName}</h1>
                    <div className="email">{user.email}</div>
                    {(user.city || user.area) && (
                        <div className="location">📍 {user.area}{user.area && user.city ? ', ' : ''}{user.city}</div>
                    )}
                </div>
            </div>

            {!editing ? (
                <>
                    <div className="profile-section">
                        <h2>About</h2>
                        <div className="glass-card" style={{ padding: 20 }}>
                            <p style={{ color: user.bio ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                                {user.bio || 'No bio yet. Edit your profile to add one!'}
                            </p>
                        </div>
                    </div>

                    <div className="profile-section">
                        <h2>My Interests</h2>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                            {userInterests.length > 0 ? userInterests.map(sport => {
                                const info = getSportInfo(sport);
                                return (
                                    <span key={sport} className={`sport-badge sport-badge-${sport}`}>
                                        {info.icon} {info.label}
                                    </span>
                                );
                            }) : (
                                <p style={{ color: 'var(--text-muted)' }}>No interests selected yet.</p>
                            )}
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: 12, marginTop: 32 }}>
                        <button className="btn btn-primary" onClick={() => setEditing(true)}>Edit Profile</button>
                        <button className="btn btn-danger" onClick={logout}>Logout</button>
                    </div>
                </>
            ) : (
                <div className="glass-card" style={{ padding: 32 }}>
                    <h2 style={{ marginBottom: 24 }}>Edit Profile</h2>
                    <div className="form-group">
                        <label>Full Name</label>
                        <input type="text" className="form-input" value={fullName} onChange={(e) => setFullName(e.target.value)} />
                    </div>
                    <div className="form-group">
                        <label>Bio</label>
                        <textarea className="form-input" value={bio} onChange={(e) => setBio(e.target.value)} rows={3} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                        <div className="form-group">
                            <label>City</label>
                            <input type="text" className="form-input" value={city} onChange={(e) => setCity(e.target.value)} />
                        </div>
                        <div className="form-group">
                            <label>Area</label>
                            <input type="text" className="form-input" value={area} onChange={(e) => setArea(e.target.value)} />
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Interests</label>
                        <div className="sports-grid">
                            {SPORTS.map(sport => (
                                <div
                                    key={sport.key}
                                    className={`sport-select-card ${interests.has(sport.key) ? 'selected' : ''}`}
                                    onClick={() => toggleSport(sport.key)}
                                >
                                    <span className="sport-icon">{sport.icon}</span>
                                    <span>{sport.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: 12 }}>
                        <button className="btn btn-secondary" onClick={() => setEditing(false)}>Cancel</button>
                        <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
                            {saving ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
