import React, { useState, useRef, useEffect } from 'react';
import { Send } from 'lucide-react';
import { chatWithTutor } from '../services/api';
import ReactMarkdown from 'react-markdown';

export default function StudyAgentChat({ context, profile }) {
  const [messages, setMessages] = useState([
    { role: 'Agent', content: "Hi! I'm your study copilot. What would you like to focus on first?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    const newHistory = [...messages, { role: 'User', content: userMessage }];
    setMessages(newHistory);
    setIsLoading(true);

    try {
      const data = await chatWithTutor(userMessage, context, profile, newHistory);
      setMessages([...newHistory, { role: 'Agent', content: data.reply }]);
    } catch (err) {
      setMessages([...newHistory, { role: 'Agent', content: "Sorry, I had trouble processing that. Let's try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '500px' }}>
      <h2>Focus-Guard Study Agent</h2>
      
      <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', border: '1px solid var(--border-color)', borderRadius: '8px', marginBottom: '1rem', backgroundColor: 'var(--bg-color)' }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ 
            display: 'flex', 
            justifyContent: msg.role === 'User' ? 'flex-end' : 'flex-start',
            marginBottom: '1rem'
          }}>
            <div style={{
              maxWidth: '80%',
              padding: '0.75rem 1.2rem',
              borderRadius: '12px',
              backgroundColor: msg.role === 'User' ? 'var(--primary-color)' : 'var(--surface-color)',
              color: msg.role === 'User' ? 'white' : 'var(--text-color)',
              border: msg.role === 'Agent' ? '1px solid var(--border-color)' : 'none'
            }}>
              <ReactMarkdown>{msg.content}</ReactMarkdown>
            </div>
          </div>
        ))}
        {isLoading && (
          <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
             <div style={{ padding: '0.75rem 1.2rem', borderRadius: '12px', backgroundColor: 'var(--surface-color)', border: '1px solid var(--border-color)' }}>
                <em>Thinking...</em>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSend} style={{ display: 'flex', gap: '0.5rem' }}>
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a question..."
          style={{ margin: 0, flex: 1 }}
          disabled={isLoading}
        />
        <button type="submit" className="btn" disabled={isLoading} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Send size={20} />
          <span className="sr-only">Send</span>
        </button>
      </form>
    </div>
  );
}
