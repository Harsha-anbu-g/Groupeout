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
        return (
            <div className="loading-spinner">
                <div className="spinner" />
            </div>
        );
    }

    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

    return (
        <div className="page animate-in">
            {/* Dashboard hero banner */}
            <div className="dash-hero">
                <div className="dash-hero-orbs">
                    <div className="orb orb-1" />
                    <div className="orb orb-2" />
                </div>
                <div className="dash-hero-content">
                    <span className="dash-greeting">{greeting}</span>
                    <h1 className="dash-name">
                        {user?.fullName?.split(' ')[0]}<span className="dash-wave">!</span>
                    </h1>
                    <p className="dash-tagline">Ready to play? Here's what's happening nearby.</p>
                </div>
            </div>

            {/* Stats row */}
            <div className="dashboard-stats">
                <div className="stat-card glass-card">
                    <div className="stat-icon">&#9889;</div>
                    <div className="stat-value">{activities.length}</div>
                    <div className="stat-label">Open Activities</div>
                </div>
                <div className="stat-card glass-card">
                    <div className="stat-icon">&#128101;</div>
                    <div className="stat-value">{nearbyUsers.length}</div>
                    <div className="stat-label">Players Nearby</div>
                </div>
                <div className="stat-card glass-card">
                    <div className="stat-icon">&#127942;</div>
                    <div className="stat-value">{myActivities.length}</div>
                    <div className="stat-label">Your Games</div>
                </div>
                <div className="stat-card glass-card">
                    <div className="stat-icon">&#127919;</div>
                    <div className="stat-value">{user?.interests?.size || user?.interests?.length || 0}</div>
                    <div className="stat-label">Your Sports</div>
                </div>
            </div>

            {/* Quick actions */}
            <div className="dash-actions">
                <Link to="/create" className="dash-action-card glass-card">
                    <span className="dash-action-icon">+</span>
                    <span className="dash-action-label">Create Activity</span>
                </Link>
                <Link to="/discover" className="dash-action-card glass-card">
                    <span className="dash-action-icon">&#128269;</span>
                    <span className="dash-action-label">Discover</span>
                </Link>
                <Link to="/profile" className="dash-action-card glass-card">
                    <span className="dash-action-icon">&#9881;</span>
                    <span className="dash-action-label">Profile</span>
                </Link>
            </div>

            {/* Activities section */}
            <div className="section-header">
                <h2 className="section-title">Activities Near You</h2>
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
                    <div className="empty-state-icon">&#127935;</div>
                    <h3>No activities yet</h3>
                    <p>Be the first to create one!</p>
                    <Link to="/create" className="btn btn-primary" style={{ marginTop: 16 }}>Create Activity</Link>
                </div>
            )}

            {/* Nearby players */}
            {nearbyUsers.length > 0 && (
                <>
                    <div className="section-header" style={{ marginTop: 48 }}>
                        <h2 className="section-title">Similar Players</h2>
                    </div>
                    <div className="grid-3">
                        {nearbyUsers.slice(0, 6).map(u => (
                            <div key={u.id} className="user-card glass-card">
                                <div className="user-avatar">{getInitials(u.fullName)}</div>
                                <div className="user-card-name">{u.fullName}</div>
                                <div className="user-card-location">{u.area || u.city || 'Unknown'}</div>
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
                    <div className="activity-card-meta-item">&#128197; {formatDateTime(activity.dateTime)}</div>
                    <div className="activity-card-meta-item">&#128205; {activity.location}</div>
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
