import React from 'react';
import '../styles/FeatureCard.css';

interface FeatureCardProps {
  title: string;
  description: string;
  buttonText: string;
  image: string;
  accentColor: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  title,
  description,
  buttonText,
  image,
  accentColor,
}) => {
  return (
    <div className="feature-card" style={{ '--accent-color': accentColor } as React.CSSProperties}>
      <div className="feature-image">
        <img src={image} alt={title} />
      </div>
      <div className="feature-content">
        <h3 className="feature-title">{title}</h3>
        <p className="feature-description">{description}</p>
        <button className="feature-button">{buttonText}</button>
      </div>
    </div>
  );
};

export default FeatureCard;