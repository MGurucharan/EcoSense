import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Overview from './pages/Overview';
import Visualizations from './pages/Visualizations';
import InteractiveMap from './pages/InteractiveMap';
import Predictions from './pages/Predictions';
import AlertsPanel from './pages/AlertsPanel';
import Reports from './pages/Reports';
import Chatbot from './components/Chatbot';

function App() {
  return (
    <Router>
      <div className="flex h-screen bg-background overflow-hidden font-sans">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-8">
          <header className="mb-8">
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
              EcoSense
            </h1>
            <p className="text-gray-400 text-sm">Environmental Pollution Analysis System</p>
          </header>
          
          <Routes>
            <Route path="/" element={<Navigate to="/overview" />} />
            <Route path="/overview" element={<Overview />} />
            <Route path="/visualizations" element={<Visualizations />} />
            <Route path="/map" element={<InteractiveMap />} />
            <Route path="/predictions" element={<Predictions />} />
            <Route path="/alerts" element={<AlertsPanel />} />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </main>
        <Chatbot />
      </div>
    </Router>
  );
}

export default App;
