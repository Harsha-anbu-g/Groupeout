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
            {/* Page header with gradient accent */}
            <div className="discover-header">
                <div className="discover-header-label">
                    <span className="discover-header-dot" />
                    <span>EXPLORE</span>
                </div>
                <h1 className="discover-title">Discover Activities</h1>
                <p className="page-subtitle">Find games and events happening near you</p>
            </div>

            {/* Filter bar */}
            <div className="discover-filters glass-card">
                <div className="discover-filter-group">
                    <label className="discover-filter-label">Sport</label>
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
                <div className="discover-filter-group">
                    <label className="discover-filter-label">City</label>
                    <input
                        type="text"
                        className="form-input"
                        placeholder="Filter by city..."
                        value={cityFilter}
                        onChange={(e) => setCityFilter(e.target.value)}
                    />
                </div>
                <Link to="/create" className="btn btn-primary">
                    <span>+ Create</span>
                </Link>
            </div>

            {/* Sport quick-filters */}
            <div className="discover-sport-chips">
                <button
                    className={`sport-chip ${sportFilter === '' ? 'active' : ''}`}
                    onClick={() => setSportFilter('')}
                >
                    All
                </button>
                {SPORTS.slice(0, 8).map(s => (
                    <button
                        key={s.key}
                        className={`sport-chip ${sportFilter === s.key ? 'active' : ''}`}
                        onClick={() => setSportFilter(sportFilter === s.key ? '' : s.key)}
                    >
                        {s.icon} {s.label}
                    </button>
                ))}
            </div>

            {/* Results count */}
            {!loading && (
                <div className="discover-results-count">
                    <span className="discover-count-num">{activities.length}</span>
                    <span className="discover-count-text">
                        {activities.length === 1 ? 'activity' : 'activities'} found
                    </span>
                </div>
            )}

            {/* Activity grid */}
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
                                        <p className="activity-card-desc">
                                            {activity.description.length > 100
                                                ? activity.description.slice(0, 100) + '...'
                                                : activity.description}
                                        </p>
                                    )}
                                    <div className="activity-card-meta">
                                        <div className="activity-card-meta-item">&#128197; {formatDateTime(activity.dateTime)}</div>
                                        <div className="activity-card-meta-item">&#128205; {activity.location}</div>
                                        {activity.city && <div className="activity-card-meta-item">&#127961; {activity.city}</div>}
                                    </div>
                                    <div className="activity-card-footer">
                                        <div className="player-count">
                                            <span>{activity.currentPlayers}/{activity.maxPlayers} players</span>
                                            <div className="player-count-bar">
                                                <div className={`player-count-fill ${fillClass}`} style={{ width: `${Math.min(fillPercent, 100)}%` }} />
                                            </div>
                                        </div>
                                        {activity.isJoined ? (
                                            <span className="sport-badge" style={{ background: 'rgba(16,185,129,0.2)', color: '#34d399' }}>&#10003; Joined</span>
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
                    <div className="empty-state-icon">&#127935;</div>
                    <h3>No activities found</h3>
                    <p>Try changing your filters or create a new activity</p>
                    <Link to="/create" className="btn btn-primary" style={{ marginTop: 16 }}>Create Activity</Link>
                </div>
            )}
        </div>
    );
}
