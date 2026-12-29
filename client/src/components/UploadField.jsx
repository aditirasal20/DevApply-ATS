import { useState } from 'react';
import { IconDoc, IconFail, IconUpload } from './icons';

export default function UploadField({ file, onChange, disabled = false }) {
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState('');
  const acceptFile = (next) => {
    if (!next || disabled) return;
    if (!next.name.toLowerCase().endsWith('.pdf') || next.size > 5 * 1024 * 1024) {
      setError('Choose a PDF file smaller than 5 MB.');
      return;
    }
    setError('');
    onChange(next);
  };
  return <div className="upload">
    <label className={`upload-zone ${dragging ? 'dragging' : ''} ${file ? 'has-file' : ''} ${disabled ? 'is-disabled' : ''} ${error ? 'has-error' : ''}`} onDragOver={e => { e.preventDefault(); if (!disabled) setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={e => { e.preventDefault(); setDragging(false); acceptFile(e.dataTransfer.files[0]); }}>
      <input type="file" accept=".pdf,application/pdf" disabled={disabled} aria-label="Upload resume PDF, maximum 5 MB" onChange={e => { acceptFile(e.target.files[0]); e.target.value = ''; }} />
      <span className="upload-zone__icon">{file ? <IconDoc size={28} /> : <IconUpload size={28} />}</span>
      <span className="upload-zone__text">
        <span className="upload-zone__title">{file ? file.name : 'Click to upload or drag and drop'}</span>
        <span className="upload-zone__hint">{file ? 'Ready to analyze · Click to replace' : 'PDF files only · Maximum 5 MB'}</span>
      </span>
      <span className="upload-zone__tag" aria-hidden="true">PDF</span>
    </label>
    {error && <p role="alert" className="field-error"><IconFail size={16} />{error}</p>}
  </div>;
}
