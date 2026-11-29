'use client';

import { useEffect, useState } from 'react';

export default function GameRuntime() {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;

    import('./game-engine.js').catch((error) => {
      console.error('Failed to initialize the FRUITVERSE game engine.', error);
      if (active) setFailed(true);
    });

    return () => {
      active = false;
    };
  }, []);

  if (!failed) return null;

  return (
    <div
      role="alert"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        background: 'rgba(7, 11, 22, 0.96)',
        color: '#f8fafc',
        fontWeight: 600,
        textAlign: 'center',
      }}
    >
      The game could not start. Refresh the page or check the browser console for details.
    </div>
  );
}
