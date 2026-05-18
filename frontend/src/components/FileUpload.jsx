import React, { useCallback, useState } from 'react';
import { UploadCloud } from 'lucide-react';
import { uploadDocument } from '../services/api';

export default function FileUpload({ onUploadSuccess }) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState(null);

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback(async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      await processFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleChange = async (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      await processFile(e.target.files[0]);
    }
  };

  const processFile = async (file) => {
    setIsUploading(true);
    setError(null);
    try {
      const data = await uploadDocument(file);
      onUploadSuccess(data.extracted_content);
    } catch (err) {
      setError(err.response?.data?.detail || 'Error uploading file.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="card">
      <h2>Upload Material</h2>
      <div 
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        style={{
          border: `2px dashed ${isDragging ? 'var(--primary-color)' : 'var(--border-color)'}`,
          padding: '3rem',
          textAlign: 'center',
          borderRadius: '8px',
          cursor: 'pointer',
          backgroundColor: isDragging ? 'rgba(74, 144, 226, 0.05)' : 'transparent'
        }}
        onClick={() => document.getElementById('file-upload').click()}
      >
        <UploadCloud size={48} color="var(--primary-color)" style={{ marginBottom: '1rem' }} />
        <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
          {isUploading ? 'Processing...' : 'Click or drag file to upload'}
        </p>
        <p style={{ opacity: 0.8, fontSize: '0.9rem' }}>Supports PDF, TXT, MD, PNG, JPG</p>
        <input 
          type="file" 
          id="file-upload" 
          style={{ display: 'none' }} 
          onChange={handleChange}
          accept=".pdf,.txt,.md,.png,.jpg,.jpeg"
        />
      </div>
      {error && (
        <div style={{ color: 'var(--error-color)', marginTop: '1rem', padding: '1rem', backgroundColor: 'rgba(255,107,107,0.1)', borderRadius: '8px' }}>
          <strong>Error:</strong> {error}
        </div>
      )}
    </div>
  );
}
