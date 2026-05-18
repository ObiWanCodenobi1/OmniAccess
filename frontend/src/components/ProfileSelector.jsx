import React from 'react';

const PROFILES = [
  { id: 'General', label: 'General Accessible', desc: 'Standard readable format' },
  { id: 'ADHD', label: 'ADHD Mode', desc: 'Chunked text, micro-tasks' },
  { id: 'Dyslexia', label: 'Dyslexia Mode', desc: 'Specialized font, spaced lines' },
  { id: 'Autism', label: 'Autism Mode', desc: 'Literal tone, structured steps' }
];

export default function ProfileSelector({ currentProfile, onProfileChange }) {
  return (
    <div className="card">
      <h2>Select Cognitive Profile</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
        {PROFILES.map(profile => (
          <button
            key={profile.id}
            className={`btn ${currentProfile === profile.id ? '' : 'btn-secondary'}`}
            onClick={() => onProfileChange(profile.id)}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '1rem' }}
            aria-pressed={currentProfile === profile.id}
          >
            <strong style={{ marginBottom: '0.5rem' }}>{profile.label}</strong>
            <span style={{ fontSize: '0.85rem', opacity: 0.8 }}>{profile.desc}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
