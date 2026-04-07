import { useState, useEffect } from 'react';
import './Countdown.css';

export default function Countdown({ targetDate }) {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft(targetDate));
  const [isToday, setIsToday] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const tl = getTimeLeft(targetDate);
      setTimeLeft(tl);
      if (tl.total <= 0) {
        setIsToday(true);
        clearInterval(interval);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  if (isToday) return null;

  return (
    <div className="countdown-container">
      <div className="countdown-label">Birthday Countdown ✨</div>
      <div className="countdown-grid">
        <CountdownUnit value={timeLeft.days} label="Days" />
        <span className="countdown-sep">:</span>
        <CountdownUnit value={timeLeft.hours} label="Hours" />
        <span className="countdown-sep">:</span>
        <CountdownUnit value={timeLeft.minutes} label="Minutes" />
        <span className="countdown-sep">:</span>
        <CountdownUnit value={timeLeft.seconds} label="Seconds" />
      </div>
    </div>
  );
}

function CountdownUnit({ value, label }) {
  return (
    <div className="countdown-unit">
      <span className="countdown-value">{String(value).padStart(2, '0')}</span>
      <span className="countdown-unit-label">{label}</span>
    </div>
  );
}

function getTimeLeft(targetDate) {
  const now = new Date();
  const target = new Date(targetDate);
  const total = target - now;

  if (total <= 0) {
    return { total: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    total,
    days: Math.floor(total / (1000 * 60 * 60 * 24)),
    hours: Math.floor((total / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((total / (1000 * 60)) % 60),
    seconds: Math.floor((total / 1000) % 60),
  };
}
