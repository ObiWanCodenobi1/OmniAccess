import React, { useState, useEffect } from 'react';
import FileUpload from './components/FileUpload';
import ProfileSelector from './components/ProfileSelector';
import MarkdownViewer from './components/MarkdownViewer';
import StudyAgentChat from './components/StudyAgentChat';
import Dashboard from './components/Dashboard';
import { adaptContent } from './services/api';

function App() {
  const [profile, setProfile] = useState('General');
  const [extractedContext, setExtractedContext] = useState('');
  const [adaptedContent, setAdaptedContent] = useState('');
  const [isAdapting, setIsAdapting] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', profile.toLowerCase());
  }, [profile]);

  const handleUploadSuccess = async (content) => {
    setExtractedContext(content);
    await applyAdaptation(content, profile);
  };

  const handleProfileChange = async (newProfile) => {
    setProfile(newProfile);
    if (extractedContext) {
      await applyAdaptation(extractedContext, newProfile);
    }
  };

  const applyAdaptation = async (text, currentProfile) => {
    setIsAdapting(true);
    try {
      const data = await adaptContent(text, currentProfile);
      setAdaptedContent(data.adapted_content);
    } catch (err) {
      console.error("Adaptation error", err);
      setAdaptedContent("Error adapting content. Please try again.");
    } finally {
      setIsAdapting(false);
    }
  };

  return (
    <div className="container">
      <header style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <h1 style={{ color: 'var(--primary-color)', fontSize: '2.5rem' }}>OmniAccess Agent</h1>
        <p style={{ opacity: 0.8, fontSize: '1.1rem' }}>Your Multimodal, Neurodivergent-Friendly Study Copilot</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
        <section>
          <ProfileSelector currentProfile={profile} onProfileChange={handleProfileChange} />
        </section>

        {!extractedContext && (
          <section>
            <FileUpload onUploadSuccess={handleUploadSuccess} />
            <Dashboard />
          </section>
        )}

        {extractedContext && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
            <section>
              <h2>Study Material</h2>
              {isAdapting ? (
                <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                  <p>Adapting content for {profile} mode...</p>
                </div>
              ) : (
                <MarkdownViewer content={adaptedContent} />
              )}
            </section>
            
            <section>
              <StudyAgentChat context={adaptedContent || extractedContext} profile={profile} />
            </section>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
