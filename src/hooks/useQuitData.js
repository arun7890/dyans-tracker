import { useState, useEffect } from 'react';

const STORAGE_KEY = 'quit_streak_minimal_data';

export const useQuitData = () => {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
    return {
      isSetup: false,
      quitDate: null,
      name: ''
    };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const markSetupComplete = (setupData) => {
    setData({
      isSetup: true,
      quitDate: setupData.quitDate || new Date().toISOString(),
      name: setupData.name || ''
    });
  };

  const resetData = () => {
    setData({
      isSetup: false,
      quitDate: null,
      name: ''
    });
    localStorage.removeItem(STORAGE_KEY);
  };

  return {
    data,
    markSetupComplete,
    resetData
  };
};
