import React, { useState } from 'react';
import type { UserDetails } from '../types';

interface RegistrationProps {
  onStart: (details: UserDetails) => void;
}

export const Registration: React.FC<RegistrationProps> = ({ onStart }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    onStart({ name: name.trim(), email: email.trim() });
  };

  return (
    <div className="reg-container fade-in">
      <div className="glass-card reg-card">
        <div className="header-banner">
          <div className="header-logo">⚽🏆</div>
          <h1 className="reg-title">FIFA WC 2026 PREDICTION</h1>
          <p className="reg-subtitle">
            Predict the tournament groups, fill out the knockout bracket, and download your custom shareable prediction card!
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="name">Your Name</label>
            <input
              type="text"
              id="name"
              className="form-input"
              placeholder="e.g. John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="email">Your Email</label>
            <input
              type="email"
              id="email"
              className="form-input"
              placeholder="e.g. john@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {error && (
            <p style={{ color: '#ef4444', fontSize: '0.85rem', marginBottom: '1rem', fontWeight: 500 }}>
              ⚠️ {error}
            </p>
          )}

          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.9rem' }}>
            Start Predictor 🚀
          </button>
        </form>
      </div>
    </div>
  );
};
export default Registration;
