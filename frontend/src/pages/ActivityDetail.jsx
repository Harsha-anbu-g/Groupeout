import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api } from '../api';
import { getSportInfo, formatDateTime, getInitials } from '../utils';

export default function ActivityDetail() {
    const { id } = useParams();
    const [activity, setActivity] = useState(null);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        api.getActivity(id)
            .then(setActivity)
            .catch(() => navigate('/discover'))
            .finally(() => setLoading(false));
    }, [id]);

    const handleJoin = async () => {
        setActionLoading(true);
        setError('');
        try {
            const updated = await api.joinActivity(id);
            setActivity(updated);
        } catch (err) {
            setError(err.message);
        } finally {
            setActionLoading(false);
        }
    };

    const handleLeave = async () => {
        setActionLoading(true);
        setError('');
        try {
            const updated = await api.leaveActivity(id);
            setActivity(updated);
        } catch (err) {
            setError(err.message);
        } finally {
            setActionLoading(false);
        }
    };

    if (loading) {
        return <div className="loading-spinner"><div className="spinner" /></div>;
    }

    if (!activity) return null;

    const sport = getSportInfo(activity.sport);
    const fillPercent = (activity.currentPlayers / activity.maxPlayers) * 100;
    const spotsLeft = activity.maxPlayers - activity.currentPlayers;

    return (
        <div className="detail-page animate-in">
            <Link to="/discover" style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: 4, marginBottom: 24 }}>
                ← Back to Discover
            </Link>

            <div className="detail-header">
                <span className={`sport-badge sport-badge-${activity.sport}`} style={{ marginBottom: 12, display: 'inline-flex' }}>
                    {sport.icon} {sport.label}
                </span>
                <h1 className="detail-title">{activity.title}</h1>
                {activity.description && (
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.6 }}>
                        {activity.description}
                    </p>
                )}
            </div>

            {error && <div className="error-message">{error}</div>}

            <div className="detail-info">
                <div className="detail-info-item">
                    <div className="detail-info-label">📅 Date & Time</div>
                    <div className="detail-info-value">{formatDateTime(activity.dateTime)}</div>
                </div>
                <div className="detail-info-item">
                    <div className="detail-info-label">📍 Location</div>
                    <div className="detail-info-value">{activity.location}</div>
                </div>
                <div className="detail-info-item">
                    <div className="detail-info-label">👥 Players</div>
                    <div className="detail-info-value">
                        {activity.currentPlayers} / {activity.maxPlayers}
                        <span style={{ color: spotsLeft > 0 ? 'var(--accent-green)' : 'var(--accent-red)', marginLeft: 8, fontSize: '0.85rem' }}>
                            {spotsLeft > 0 ? `(${spotsLeft} spot${spotsLeft > 1 ? 's' : ''} left)` : '(Full)'}
                        </span>
                    </div>
                </div>
                <div className="detail-info-item">
                    <div className="detail-info-label">🏷️ Status</div>
                    <div className="detail-info-value" style={{ color: activity.status === 'OPEN' ? 'var(--accent-green)' : 'var(--accent-orange)' }}>
                        {activity.status}
                    </div>
                </div>
            </div>

            <div style={{ display: 'flex', gap: 12, marginBottom: 32 }}>
                {activity.joined ? (
                    <button className="btn btn-danger" onClick={handleLeave} disabled={actionLoading}>
                        {actionLoading ? 'Leaving...' : 'Leave Activity'}
                    </button>
                ) : activity.status === 'OPEN' ? (
                    <button className="btn btn-primary btn-lg" onClick={handleJoin} disabled={actionLoading}>
                        {actionLoading ? 'Joining...' : `🎉 Join Activity (${spotsLeft} spot${spotsLeft > 1 ? 's' : ''} left)`}
                    </button>
                ) : (
                    <div className="sport-badge" style={{ background: 'rgba(239,68,68,0.2)', color: '#f87171', padding: '12px 24px', fontSize: '1rem' }}>
                        This activity is full
                    </div>
                )}
            </div>

            <div className="participants-section">
                <h2 style={{ fontSize: '1.2rem', marginBottom: 4 }}>Participants ({activity.currentPlayers})</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: 16 }}>
                    People who are playing
                </p>
                <div className="participants-list">
                    {(activity.participants || []).map(p => (
                        <div key={p.id} className="participant-chip">
                            <div className="participant-avatar">{getInitials(p.fullName)}</div>
                            <div>
                                <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{p.fullName}</div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                    {p.area || p.city || ''}
                                    {p.id === activity.creator?.id && ' • Organizer'}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {activity.creator && (
                <div style={{ marginTop: 32, padding: 20, borderRadius: 'var(--radius-md)', background: 'var(--bg-glass)', border: '1px solid var(--border-color)' }}>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 8 }}>Organized by</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div className="participant-avatar">{getInitials(activity.creator.fullName)}</div>
                        <div>
                            <div style={{ fontWeight: 700 }}>{activity.creator.fullName}</div>
                            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{activity.creator.city}</div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
