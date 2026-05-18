import React from 'react';
import { Activity, BookOpen, Target, Clock } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="card">
      <h2>Your Progress</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
        <div style={{ padding: '1rem', backgroundColor: 'var(--bg-color)', borderRadius: '8px', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <BookOpen size={32} color="var(--primary-color)" style={{ marginBottom: '0.5rem' }} />
          <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>5</span>
          <span style={{ fontSize: '0.9rem', opacity: 0.8 }}>Docs Studied</span>
        </div>
        <div style={{ padding: '1rem', backgroundColor: 'var(--bg-color)', borderRadius: '8px', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Activity size={32} color="var(--success-color)" style={{ marginBottom: '0.5rem' }} />
          <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>12</span>
          <span style={{ fontSize: '0.9rem', opacity: 0.8 }}>Day Streak</span>
        </div>
        <div style={{ padding: '1rem', backgroundColor: 'var(--bg-color)', borderRadius: '8px', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Target size={32} color="#f59f00" style={{ marginBottom: '0.5rem' }} />
          <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>85%</span>
          <span style={{ fontSize: '0.9rem', opacity: 0.8 }}>Quiz Avg</span>
        </div>
        <div style={{ padding: '1rem', backgroundColor: 'var(--bg-color)', borderRadius: '8px', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Clock size={32} color="#e64980" style={{ marginBottom: '0.5rem' }} />
          <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>12h</span>
          <span style={{ fontSize: '0.9rem', opacity: 0.8 }}>Focus Time</span>
        </div>
      </div>
    </div>
  );
}
