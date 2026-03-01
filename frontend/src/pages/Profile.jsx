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
            {/* Profile banner */}
            <div className="profile-banner">
                <div className="profile-banner-orbs">
                    <div className="orb orb-1" />
                    <div className="orb orb-2" />
                </div>
                <div className="profile-banner-content">
                    <div className="profile-avatar-large">{getInitials(user.fullName)}</div>
                    <div className="profile-info">
                        <h1 className="profile-name">{user.fullName}</h1>
                        <div className="profile-email">{user.email}</div>
                        {(user.city || user.area) && (
                            <div className="profile-location">
                                <span className="profile-location-icon">&#128205;</span>
                                {user.area}{user.area && user.city ? ', ' : ''}{user.city}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {!editing ? (
                <>
                    {/* About section */}
                    <div className="profile-section">
                        <div className="profile-section-header">
                            <h2>About</h2>
                        </div>
                        <div className="profile-about glass-card">
                            <p className={user.bio ? '' : 'muted'}>
                                {user.bio || 'No bio yet. Edit your profile to add one!'}
                            </p>
                        </div>
                    </div>

                    {/* Stats strip */}
                    <div className="profile-stats-strip">
                        <div className="profile-stat">
                            <span className="profile-stat-value">{userInterests.length}</span>
                            <span className="profile-stat-label">Sports</span>
                        </div>
                        <div className="profile-stat-divider" />
                        <div className="profile-stat">
                            <span className="profile-stat-value">0</span>
                            <span className="profile-stat-label">Games Played</span>
                        </div>
                        <div className="profile-stat-divider" />
                        <div className="profile-stat">
                            <span className="profile-stat-value">0</span>
                            <span className="profile-stat-label">Created</span>
                        </div>
                    </div>

                    {/* Interests */}
                    <div className="profile-section">
                        <div className="profile-section-header">
                            <h2>My Interests</h2>
                        </div>
                        <div className="profile-interests">
                            {userInterests.length > 0 ? userInterests.map(sport => {
                                const info = getSportInfo(sport);
                                return (
                                    <span key={sport} className={`sport-badge sport-badge-${sport}`}>
                                        {info.icon} {info.label}
                                    </span>
                                );
                            }) : (
                                <p className="muted">No interests selected yet.</p>
                            )}
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="profile-actions">
                        <button className="btn btn-primary" onClick={() => setEditing(true)}>
                            Edit Profile
                        </button>
                        <button className="btn btn-danger" onClick={logout}>
                            Logout
                        </button>
                    </div>
                </>
            ) : (
                <div className="profile-edit glass-card">
                    <h2 className="profile-edit-title">Edit Profile</h2>
                    <div className="form-group">
                        <label>Full Name</label>
                        <input type="text" className="form-input" value={fullName} onChange={(e) => setFullName(e.target.value)} />
                    </div>
                    <div className="form-group">
                        <label>Bio</label>
                        <textarea className="form-input" value={bio} onChange={(e) => setBio(e.target.value)} rows={3} placeholder="Tell us about yourself..." />
                    </div>
                    <div className="profile-edit-row">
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
                    <div className="profile-edit-actions">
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
