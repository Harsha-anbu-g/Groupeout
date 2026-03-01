import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../api';
import { getSportInfo, formatDateTime, getInitials } from '../utils';

export default function Dashboard() {
    const { user } = useAuth();
    const [activities, setActivities] = useState([]);
    const [nearbyUsers, setNearbyUsers] = useState([]);
    const [myActivities, setMyActivities] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            api.getActivities().catch(() => []),
            api.getNearbyUsers().catch(() => []),
            api.getMyActivities().catch(() => []),
        ]).then(([acts, users, mine]) => {
            setActivities(acts);
            setNearbyUsers(users);
            setMyActivities(mine);
            setLoading(false);
        });
    }, []);

    if (loading) {
        return <div className="loading-spinner"><div className="spinner" /></div>;
    }

    return (
        <div className="page animate-in">
            <div className="page-header">
                <h1 className="page-title">
                    Hey, {user?.fullName?.split(' ')[0]}! 👋
                </h1>
                <p className="page-subtitle">Ready to play? Here's what's happening nearby.</p>
            </div>

            <div className="dashboard-stats">
                <div className="stat-card glass-card">
                    <div className="stat-value">{activities.length}</div>
                    <div className="stat-label">Open Activities</div>
                </div>
                <div className="stat-card glass-card">
                    <div className="stat-value">{nearbyUsers.length}</div>
                    <div className="stat-label">Players Nearby</div>
                </div>
                <div className="stat-card glass-card">
                    <div className="stat-value">{myActivities.length}</div>
                    <div className="stat-label">Your Games</div>
                </div>
                <div className="stat-card glass-card">
                    <div className="stat-value">{user?.interests?.size || user?.interests?.length || 0}</div>
                    <div className="stat-label">Your Sports</div>
                </div>
            </div>

            <div className="section-header">
                <h2 className="section-title">🔥 Activities Near You</h2>
                <Link to="/discover" className="btn btn-secondary btn-sm">View All</Link>
            </div>
            {activities.length > 0 ? (
                <div className="grid-2">
                    {activities.slice(0, 4).map(activity => (
                        <ActivityCard key={activity.id} activity={activity} />
                    ))}
                </div>
            ) : (
                <div className="empty-state glass-card">
                    <div className="empty-state-icon">🏟️</div>
                    <h3>No activities yet</h3>
                    <p>Be the first to create one!</p>
                    <Link to="/create" className="btn btn-primary" style={{ marginTop: 16 }}>Create Activity</Link>
                </div>
            )}

            {nearbyUsers.length > 0 && (
                <>
                    <div className="section-header" style={{ marginTop: 40 }}>
                        <h2 className="section-title">👥 Players With Similar Interests</h2>
                    </div>
                    <div className="grid-3">
                        {nearbyUsers.slice(0, 6).map(u => (
                            <div key={u.id} className="user-card">
                                <div className="user-avatar">{getInitials(u.fullName)}</div>
                                <div className="user-card-name">{u.fullName}</div>
                                <div className="user-card-location">📍 {u.area || u.city || 'Unknown'}</div>
                                <div className="user-card-interests">
                                    {(u.interests instanceof Set ? Array.from(u.interests) : u.interests || []).slice(0, 3).map(sport => {
                                        const info = getSportInfo(sport);
                                        return (
                                            <span key={sport} className={`sport-badge sport-badge-${sport}`}>
                                                {info.icon} {info.label}
                                            </span>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}

function ActivityCard({ activity }) {
    const sport = getSportInfo(activity.sport);
    const fillPercent = (activity.currentPlayers / activity.maxPlayers) * 100;
    const fillClass = fillPercent >= 100 ? 'full' : fillPercent >= 60 ? 'medium' : 'low';

    return (
        <Link to={`/activity/${activity.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="activity-card">
                <div className="activity-card-header">
                    <div>
                        <div className="activity-card-title">{activity.title}</div>
                        <span className={`sport-badge sport-badge-${activity.sport}`}>
                            {sport.icon} {sport.label}
                        </span>
                    </div>
                </div>
                <div className="activity-card-meta">
                    <div className="activity-card-meta-item">📅 {formatDateTime(activity.dateTime)}</div>
                    <div className="activity-card-meta-item">📍 {activity.location}</div>
                </div>
                <div className="activity-card-footer">
                    <div className="player-count">
                        <span>{activity.currentPlayers}/{activity.maxPlayers} players</span>
                        <div className="player-count-bar">
                            <div className={`player-count-fill ${fillClass}`} style={{ width: `${fillPercent}%` }} />
                        </div>
                    </div>
                    {activity.status === 'OPEN' ? (
                        <span className="btn btn-primary btn-sm">Join</span>
                    ) : (
                        <span className="sport-badge" style={{ background: 'rgba(239,68,68,0.2)', color: '#f87171' }}>Full</span>
                    )}
                </div>
            </div>
        </Link>
    );
}
