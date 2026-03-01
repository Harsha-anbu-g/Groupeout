import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import { SPORTS, getSportInfo, formatDateTime } from '../utils';

export default function Discover() {
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [sportFilter, setSportFilter] = useState('');
    const [cityFilter, setCityFilter] = useState('');

    const fetchActivities = async () => {
        setLoading(true);
        try {
            const params = {};
            if (sportFilter) params.sport = sportFilter;
            if (cityFilter) params.city = cityFilter;
            const data = await api.getActivities(params);
            setActivities(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchActivities(); }, [sportFilter, cityFilter]);

    return (
        <div className="page animate-in">
            <div className="page-header">
                <h1 className="page-title">🔍 Discover Activities</h1>
                <p className="page-subtitle">Find games and events happening near you</p>
            </div>

            <div className="filters-bar glass-card">
                <div style={{ flex: 1, minWidth: 200 }}>
                    <select
                        className="form-input"
                        value={sportFilter}
                        onChange={(e) => setSportFilter(e.target.value)}
                    >
                        <option value="">All Sports</option>
                        {SPORTS.map(s => (
                            <option key={s.key} value={s.key}>{s.icon} {s.label}</option>
                        ))}
                    </select>
                </div>
                <div style={{ flex: 1, minWidth: 200 }}>
                    <input
                        type="text"
                        className="form-input"
                        placeholder="Filter by city..."
                        value={cityFilter}
                        onChange={(e) => setCityFilter(e.target.value)}
                    />
                </div>
                <Link to="/create" className="btn btn-primary">+ Create Activity</Link>
            </div>

            {loading ? (
                <div className="loading-spinner"><div className="spinner" /></div>
            ) : activities.length > 0 ? (
                <div className="grid-2">
                    {activities.map(activity => {
                        const sport = getSportInfo(activity.sport);
                        const fillPercent = (activity.currentPlayers / activity.maxPlayers) * 100;
                        const fillClass = fillPercent >= 100 ? 'full' : fillPercent >= 60 ? 'medium' : 'low';
                        return (
                            <Link key={activity.id} to={`/activity/${activity.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                                <div className="activity-card">
                                    <div className="activity-card-header">
                                        <div>
                                            <div className="activity-card-title">{activity.title}</div>
                                            <span className={`sport-badge sport-badge-${activity.sport}`}>
                                                {sport.icon} {sport.label}
                                            </span>
                                        </div>
                                    </div>
                                    {activity.description && (
                                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: 12 }}>
                                            {activity.description.length > 100
                                                ? activity.description.slice(0, 100) + '...'
                                                : activity.description}
                                        </p>
                                    )}
                                    <div className="activity-card-meta">
                                        <div className="activity-card-meta-item">📅 {formatDateTime(activity.dateTime)}</div>
                                        <div className="activity-card-meta-item">📍 {activity.location}</div>
                                        {activity.city && <div className="activity-card-meta-item">🏙️ {activity.city}</div>}
                                    </div>
                                    <div className="activity-card-footer">
                                        <div className="player-count">
                                            <span>{activity.currentPlayers}/{activity.maxPlayers} players</span>
                                            <div className="player-count-bar">
                                                <div className={`player-count-fill ${fillClass}`} style={{ width: `${Math.min(fillPercent, 100)}%` }} />
                                            </div>
                                        </div>
                                        {activity.isJoined ? (
                                            <span className="sport-badge" style={{ background: 'rgba(16,185,129,0.2)', color: '#34d399' }}>✓ Joined</span>
                                        ) : activity.status === 'OPEN' ? (
                                            <span className="btn btn-primary btn-sm">Join</span>
                                        ) : (
                                            <span className="sport-badge" style={{ background: 'rgba(239,68,68,0.2)', color: '#f87171' }}>Full</span>
                                        )}
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            ) : (
                <div className="empty-state glass-card">
                    <div className="empty-state-icon">🏟️</div>
                    <h3>No activities found</h3>
                    <p>Try changing your filters or create a new activity</p>
                    <Link to="/create" className="btn btn-primary" style={{ marginTop: 16 }}>Create Activity</Link>
                </div>
            )}
        </div>
    );
}
