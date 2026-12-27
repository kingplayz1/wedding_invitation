import React, { useEffect, useState } from 'react';

interface CountdownTimerProps {
  labels: {
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
  };
  hairlineClass: string;
  accentTextClass: string;
  mutedTextClass: string;
}

// Target: Sunday, 31 January 2027 at 8:00 PM IST (+05:30)
const WEDDING_TARGET_MS = new Date('2027-01-31T20:00:00+05:30').getTime();

function computeTimeLeft() {
  const diff = Math.max(0, WEDDING_TARGET_MS - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({
  labels,
  hairlineClass,
  accentTextClass,
  mutedTextClass,
}) => {
  const [timeLeft, setTimeLeft] = useState(computeTimeLeft);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(computeTimeLeft());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { value: timeLeft.days, label: labels.days },
    { value: timeLeft.hours, label: labels.hours },
    { value: timeLeft.minutes, label: labels.minutes },
    { value: timeLeft.seconds, label: labels.seconds },
  ];

  return (
    <div
      className={`grid grid-cols-2 sm:grid-cols-4 border-y ${hairlineClass} max-w-3xl mx-auto sm:divide-x ${hairlineClass}`}
    >
      {units.map((unit, idx) => (
        <div
          key={unit.label}
          className={`py-5 sm:py-6 px-4 text-center ${
            idx >= 2 ? `border-t sm:border-t-0 ${hairlineClass}` : ''
          } ${idx % 2 === 1 ? `border-l sm:border-l-0 ${hairlineClass}` : ''}`}
        >
          <div
            className={`font-display text-4xl sm:text-5xl lg:text-6xl font-medium tabular-nums tracking-tight ${accentTextClass}`}
          >
            {String(unit.value).padStart(2, '0')}
          </div>
          <div className={`mt-1 text-xs font-ui tracking-wider ${mutedTextClass}`}>
            {unit.label}
          </div>
        </div>
      ))}
    </div>
  );
};
