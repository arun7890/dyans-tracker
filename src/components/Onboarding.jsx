import React, { useState } from 'react';
import { CigaretteOff } from 'lucide-react';
import './Onboarding.css';

const Onboarding = ({ onComplete }) => {
  const [formData, setFormData] = useState(() => {
    const now = new Date();
    let hours = now.getHours();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    
    return {
      date: now.toISOString().slice(0, 10),
      hour: hours.toString(),
      minute: now.getMinutes().toString().padStart(2, '0'),
      ampm: ampm
    };
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleQuitNow = (e) => {
    e.preventDefault();
    onComplete({
      name: 'Dyan',
      quitDate: new Date().toISOString()
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    let hours = parseInt(formData.hour, 10);
    if (formData.ampm === 'PM' && hours !== 12) {
      hours += 12;
    } else if (formData.ampm === 'AM' && hours === 12) {
      hours = 0;
    }
    
    // Create the precise date string
    const quitDateObj = new Date(formData.date);
    quitDateObj.setHours(hours, parseInt(formData.minute, 10), 0, 0);

    onComplete({
      name: 'Dyan',
      quitDate: quitDateObj.toISOString()
    });
  };

  // Generate options for hours and minutes
  const hoursOptions = Array.from({ length: 12 }, (_, i) => i + 1);
  const minutesOptions = Array.from({ length: 60 }, (_, i) => i.toString().padStart(2, '0'));

  return (
    <div className="onboarding-container">
      <div className="onboarding-card">
        <div className="onboarding-header">
          <CigaretteOff className="heart-icon" size={36} color="var(--accent-pink)" />
          <h1>New Beginnings, Dyan.</h1>
          <p>A simple space to celebrate your journey.</p>
        </div>

        <form onSubmit={handleSubmit} className="onboarding-form">
          <div className="button-group">
            <button type="button" onClick={handleQuitNow} className="start-btn quit-now-btn">
              I Quit Right Now! 🚀
            </button>
            
            <div className="divider">or choose a past date & time</div>
            
            <div className="form-group">
              <input 
                type="date" 
                name="date" 
                value={formData.date} 
                onChange={handleChange} 
                className="minimal-input date-input"
                required
              />
            </div>
            
            <div className="time-picker-row">
              <select name="hour" value={formData.hour} onChange={handleChange} className="minimal-input time-select">
                {hoursOptions.map(h => (
                  <option key={h} value={h}>{h}</option>
                ))}
              </select>
              <span className="time-colon">:</span>
              <select name="minute" value={formData.minute} onChange={handleChange} className="minimal-input time-select">
                {minutesOptions.map(m => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
              <select name="ampm" value={formData.ampm} onChange={handleChange} className="minimal-input time-select ampm">
                <option value="AM">AM</option>
                <option value="PM">PM</option>
              </select>
            </div>
            
            <button type="submit" className="start-btn secondary-btn">
              Start Streak ✨
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Onboarding;
