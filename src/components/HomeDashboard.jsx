import React, { useEffect, useState } from 'react';
import { CigaretteOff } from 'lucide-react';
import './HomeDashboard.css';

const HomeDashboard = ({ data, onReset }) => {
  const [time, setTime] = useState({
    days: 0, hours: 0, minutes: 0, seconds: 0
  });

  useEffect(() => {
    if (!data.quitDate) return;
    const quitDate = new Date(data.quitDate);

    const updateTime = () => {
      const msPassed = new Date() - quitDate;
      if (msPassed < 0) return;

      const secondsPassed = Math.floor(msPassed / 1000);
      const minutesPassed = Math.floor(secondsPassed / 60);
      const hoursPassed = Math.floor(minutesPassed / 60);
      
      setTime({
        days: Math.floor(hoursPassed / 24),
        hours: hoursPassed % 24,
        minutes: minutesPassed % 60,
        seconds: secondsPassed % 60
      });
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [data.quitDate]);

  const handleReset = () => {
    if (window.confirm("Are you sure you want to end your streak?")) {
      onReset();
    }
  };

  const QUOTES = [
    "Every second is a victory.",
    "Breathe in, breathe out.",
    "One day at a time.",
    "You are stronger than your cravings.",
    "Keep shining! ✨"
  ];

  // Pick a quote based on the day to keep it consistent for that day
  const quoteIndex = time.days % QUOTES.length;

  return (
    <div className="home-dashboard">
      <button className="quit-streak-btn" onClick={handleReset}>
        Quit
      </button>

      <div className="dashboard-content">
        <div className="greeting">
          <CigaretteOff className="heart-icon pulse" size={40} color="var(--accent-pink)" />
          <h1>You've got this, Dyan.</h1>
          <p className="quote">{QUOTES[quoteIndex]}</p>
        </div>

        <div className="streak-container">
          <div className="streak-label">SMOKE-FREE FOR</div>
          
          <div className="time-display">
            <div className="time-block">
              <span className="time-value">{time.days}</span>
              <span className="time-unit">Days</span>
            </div>
            <div className="time-separator">:</div>
            <div className="time-block">
              <span className="time-value">{time.hours.toString().padStart(2, '0')}</span>
              <span className="time-unit">Hours</span>
            </div>
          </div>

          <div className="time-display small">
            <div className="time-block">
              <span className="time-value">{time.minutes.toString().padStart(2, '0')}</span>
              <span className="time-unit">Mins</span>
            </div>
            <div className="time-separator">:</div>
            <div className="time-block">
              <span className="time-value">{time.seconds.toString().padStart(2, '0')}</span>
              <span className="time-unit">Secs</span>
            </div>
          </div>
        </div>

        <div className="personal-footer">
          Made with 💜 for Dyan
        </div>
      </div>
    </div>
  );
};

export default HomeDashboard;
