import { useEffect, useState } from 'react';
import { fetchPublicCount } from '../../lib/track.js';

// Renders nothing until the real count passes the public threshold (set on the server).
export default function InterestMeter({ className = '' }) {
  const [count, setCount] = useState(null);
  useEffect(() => { fetchPublicCount().then(setCount); }, []);
  if (!count) return null;
  const rounded = Math.floor(count / 100) * 100;
  return (
    <p className={`font-display text-h3 ${className}`}>
      {rounded.toLocaleString('en-IN')}+ people are interested
    </p>
  );
}
