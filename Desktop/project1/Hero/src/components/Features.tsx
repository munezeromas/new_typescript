import React from 'react';
import FeatureCard from './FeatureCard';
import '../styles/Features.css';

const Features: React.FC = () => {
  const features = [
    {
      id: '1',
      title: 'Learn from Real Situations.',
      description: 'Discover how to use English in everyday scenarios with real-life examples that make learning practical and relevant for daily conversations.',
      buttonText: 'Watch Demo',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop',
      accentColor: '#a3e635',
    },
    {
      id: '2',
      title: 'Practice What You Learn.',
      description: 'Master English through engaging exercises and interactive activities designed to reinforce your understanding with instant personalized feedback.',
      buttonText: 'Try a Practice Lesson',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop',
      accentColor: '#fbbf24',
    },
    {
      id: '3',
      title: 'Learn with Live Teachers.',
      description: 'Connect with certified native English teachers for personalized one-on-one sessions whenever you need guidance and real-time feedback.',
      buttonText: 'See Teacher Sessions',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=300&fit=crop',
      accentColor: '#60a5fa',
    },
    {
      id: '4',
      title: 'Track Your Progress.',
      description: 'Monitor your improvement journey with detailed analytics showing your learning milestones, achievement goals and performance insights.',
      buttonText: 'View Progress Tools',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop',
      accentColor: '#c084fc',
    },
  ];

  return (
    <section className="features">
      <div className="features-container">
        <div className="features-header">
          <span className="section-badge">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" fill="#a3e635" />
              <path d="M12 6v6l4 2" stroke="#166534" strokeWidth="2" strokeLinecap="round" />
            </svg>
            How It Works
          </span>
          <h2 className="section-title">
            A Simple and Smart Way
            <br />
            to Learn English
          </h2>
          <p className="section-description">
            Our method combines real-life videos, interactive exercises, and live teacher
            support to give you a complete, immersive learning experience.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature) => (
            <FeatureCard
              key={feature.id}
              title={feature.title}
              description={feature.description}
              buttonText={feature.buttonText}
              image={feature.image}
              accentColor={feature.accentColor}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;