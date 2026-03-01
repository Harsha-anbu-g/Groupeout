import { Link } from 'react-router-dom';

export default function Landing() {
    return (
        <div className="hero">
            {/* Animated background elements */}
            <div className="hero-bg-orbs">
                <div className="orb orb-1"></div>
                <div className="orb orb-2"></div>
                <div className="orb orb-3"></div>
            </div>
            
            <div className="hero-content">
                <div className="hero-badge">
                    <span className="badge-icon">⚡</span>
                    <span className="badge-text">Find your next game, match, or adventure</span>
                </div>
                
                <h1 className="hero-title">
                    <span className="title-line-1">Stop Playing</span>
                    <span className="title-line-2">
                        <span className="solo-text">Solo.</span>
                        <span className="brand-text">Go Groupeout.</span>
                    </span>
                </h1>
                
                <p className="hero-description">
                    Connect with people nearby who love the same sports as you.
                    <br />
                    <strong>Need a chess partner? Building a cricket team? Finding doubles for badminton?</strong>
                    <br />
                    Groupeout makes it happen.
                </p>
                
                <div className="hero-buttons">
                    <Link to="/register" className="btn btn-primary btn-lg">
                        <span>Get Started Free</span>
                        <span className="btn-arrow">→</span>
                    </Link>
                    <Link to="/login" className="btn btn-secondary btn-lg">
                        <span>Sign In</span>
                    </Link>
                </div>
            </div>

            {/* Feature cards with staggered animation */}
            <div className="hero-features">
                <div className="hero-feature glass-card" style={{ animationDelay: '0.1s' }}>
                    <div className="feature-number">01</div>
                    <div className="hero-feature-icon">🎯</div>
                    <h3>Match by Interest</h3>
                    <p>Select your favorite sports and we'll connect you with nearby players who share your passion.</p>
                </div>
                <div className="hero-feature glass-card" style={{ animationDelay: '0.2s' }}>
                    <div className="feature-number">02</div>
                    <div className="hero-feature-icon">📍</div>
                    <h3>Play Local</h3>
                    <p>Find activities in your neighborhood. No more driving across town — play where you live.</p>
                </div>
                <div className="hero-feature glass-card" style={{ animationDelay: '0.3s' }}>
                    <div className="feature-number">03</div>
                    <div className="hero-feature-icon">👥</div>
                    <h3>Build Teams</h3>
                    <p>Need 11 for cricket? 4 for badminton doubles? Create an activity and watch your team fill up.</p>
                </div>
            </div>
        </div>
    );
}
