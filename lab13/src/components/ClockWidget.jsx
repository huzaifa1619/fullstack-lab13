import { useEffect, useState } from 'react';

export default function ClockWidget() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);

    return () => {
      clearInterval(timer);
      console.log('Clock stopped');
    };
  }, []);

  return (
    <time className="clock" dateTime={now.toISOString()} aria-label="Current time">
      {now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
    </time>
  );
}
