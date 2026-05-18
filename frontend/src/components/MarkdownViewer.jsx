import React from 'react';
import ReactMarkdown from 'react-markdown';

export default function MarkdownViewer({ content }) {
  if (!content) return null;

  return (
    <div className="card" style={{ padding: '2rem', marginTop: '1.5rem', overflowX: 'auto' }}>
      <ReactMarkdown
        components={{
          h1: ({node, ...props}) => <h1 style={{ borderBottom: '2px solid var(--border-color)', paddingBottom: '0.5rem' }} {...props} />,
          h2: ({node, ...props}) => <h2 style={{ color: 'var(--primary-color)' }} {...props} />,
          p: ({node, ...props}) => <p style={{ marginBottom: '1.5rem' }} {...props} />,
          li: ({node, ...props}) => <li style={{ marginBottom: '0.5rem' }} {...props} />
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
