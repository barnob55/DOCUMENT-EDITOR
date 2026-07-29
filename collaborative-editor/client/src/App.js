import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import TextEditor from './TextEditor';

export default function App() {
  const id = Math.random().toString(36).substring(2, 9);
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to={`/documents/${id}`} replace />} />
        <Route path="/documents/:id" element={<TextEditor />} />
      </Routes>
    </Router>
  );
}