import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import PageCard from './PageCard';
import './App.css';

export default function App() {
  return (
    <HashRouter>
      <Routes>
        {/* Redirect root URL to /greetings by default */}
        <Route path="/" element={<Navigate to="/greetings" replace />} />
        
        {/* All three required routes using the SAME component */}
        <Route path="/greetings" element={<PageCard />} />
        <Route path="/profiles" element={<PageCard />} />
        <Route path="/hobbies" element={<PageCard />} />
      </Routes>
      
    </HashRouter>
  );
}