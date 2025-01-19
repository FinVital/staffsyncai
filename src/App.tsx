import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Dashboard } from './components/Dashboard';
import { PredictiveIntelligence } from './components/PredictiveIntelligence';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#0f1520]">
        <div className="p-4">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/predictive" element={<PredictiveIntelligence />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;