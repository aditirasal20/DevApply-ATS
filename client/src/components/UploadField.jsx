import { useState } from 'react';
import { FileText, UploadCloud } from 'lucide-react';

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
  return <div>
    <label className={`upload-zone ${dragging ? 'dragging' : ''}`} onDragOver={e => { e.preventDefault(); if (!disabled) setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={e => { e.preventDefault(); setDragging(false); acceptFile(e.dataTransfer.files[0]); }}>
      <input type="file" accept=".pdf,application/pdf" disabled={disabled} aria-label="Upload resume PDF, maximum 5 MB" onChange={e => { acceptFile(e.target.files[0]); e.target.value = ''; }} />
      <span className="tool-icon">{file ? <FileText size={24} /> : <UploadCloud size={24} />}</span>
      <span className="font-medium text-sm">{file ? file.name : 'Click to upload or drag and drop'}</span>
      <span className="text-xs text-gray-500">{file ? 'Ready to analyze · Click to replace' : 'PDF files only · Maximum 5 MB'}</span>
    </label>
    {error && <p role="alert" className="mt-2 text-sm text-red-600">{error}</p>}
  </div>;
}
