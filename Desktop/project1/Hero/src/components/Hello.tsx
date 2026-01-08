import React from 'react';
import '../styles/Hello.css';

const Hello: React.FC = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" fill="#86efac" />
              <path
                d="M9 12l2 2 4-4"
                stroke="#166534"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>English Courses for Every Level & Goal</span>
          </div>

          <h1 className="hero-title">
            Learn <span className="title-accent">📗 English</span>
            <br />
            <span className="title-gradient">Online</span> with Real
            <br />
            Teachers <span className="title-emoji">👨‍👩‍👧‍👦</span>
          </h1>

          <p className="hero-description">
            Improve your speaking, grammar, and confidence with interactive lessons, live
            sessions, and a learning method based on real-life situations.
          </p>

          <div className="hero-actions">
            <button className="btn-hero-primary">Start Learning for Free</button>
            <button className="btn-hero-secondary">Explore the Method</button>
          </div>

          <div className="hero-stats">
            <div className="student-avatars">
              <img src="https://i.pravatar.cc/40?img=1" alt="Student" />
              <img src="https://i.pravatar.cc/40?img=2" alt="Student" />
              <img src="https://i.pravatar.cc/40?img=3" alt="Student" />
              <img src="https://i.pravatar.cc/40?img=4" alt="Student" />
            </div>
            <div className="stats-text">
              <strong>30M+</strong> Students world wide
            </div>
          </div>
        </div>

        <div className="hero-image">
          <div className="hero-card">
            <div className="card-badge certificate">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M9 11l3 3L22 4"
                  stroke="#dc2626"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"
                  stroke="#dc2626"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <img
              src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&h=600&fit=crop"
              alt="Online English Teacher"
              className="teacher-image"
            />

            <div className="card-badge satisfaction">
              <span className="satisfaction-icon">✓</span>
              <span>94% of our students</span>
            </div>

            <div className="card-badge learning">
              <span>Learn anything, talk about</span>
            </div>

            <div className="floating-icon graduation">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#1a1a1a" />
                <path
                  d="M2 17L12 22L22 17M2 12L12 17L22 12"
                  stroke="#1a1a1a"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hello;