import { Link } from 'react-router-dom';

export default function Landing() {
    return (
        <div className="hero">
            <div className="hero-badge">🏆 Find your next game, match, or adventure</div>
            <h1>
                Stop Playing <br />
                <span className="gradient-text">Solo. Go Groupeout.</span>
            </h1>
            <p className="hero-description">
                Connect with people nearby who love the same sports as you.
                Need a chess partner? Building a cricket team? Finding doubles for badminton?
                Groupeout makes it happen.
            </p>
            <div className="hero-buttons">
                <Link to="/register" className="btn btn-primary btn-lg">Get Started Free</Link>
                <Link to="/login" className="btn btn-secondary btn-lg">Sign In</Link>
            </div>
            <div className="hero-features">
                <div className="hero-feature glass-card">
                    <div className="hero-feature-icon">🎯</div>
                    <h3>Match by Interest</h3>
                    <p>Select your favorite sports and we'll connect you with nearby players who share your passion.</p>
                </div>
                <div className="hero-feature glass-card">
                    <div className="hero-feature-icon">📍</div>
                    <h3>Play Local</h3>
                    <p>Find activities in your neighborhood. No more driving across town — play where you live.</p>
                </div>
                <div className="hero-feature glass-card">
                    <div className="hero-feature-icon">👥</div>
                    <h3>Build Teams</h3>
                    <p>Need 11 for cricket? 4 for badminton doubles? Create an activity and watch your team fill up.</p>
                </div>
            </div>
        </div>
    );
}
