import React from 'react';
import { useQuitData } from './hooks/useQuitData';
import Onboarding from './components/Onboarding';
import HomeDashboard from './components/HomeDashboard';
import FloatingBackground from './components/FloatingBackground';

function App() {
  const { data, markSetupComplete, resetData } = useQuitData();

  if (!data.isSetup) {
    return (
      <div className="app-container">
        <FloatingBackground />
        <Onboarding onComplete={markSetupComplete} />
      </div>
    );
  }

  return (
    <div className="app-container">
      <FloatingBackground />
      <HomeDashboard data={data} onReset={resetData} />
    </div>
  );
}

export default App;
