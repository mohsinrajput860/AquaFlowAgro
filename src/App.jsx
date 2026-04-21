import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import MapDiagram from './components/MapDiagram';

function App() {
  const [isWaterFlowActive, setIsWaterFlowActive] = useState(false);

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route 
            path="/dashboard" 
            element={
              <Dashboard 
                isWaterFlowActive={isWaterFlowActive} 
                setIsWaterFlowActive={setIsWaterFlowActive} 
              />
            } 
          />
          <Route 
            path="/diagram" 
            element={<MapDiagram isFlowActive={isWaterFlowActive} />} 
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
