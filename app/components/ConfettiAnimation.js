'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import styles from '../page.module.css';

// Dynamically import confetti only on client side to reduce initial bundle size
const Confetti = dynamic(() => import('react-confetti'), {
  ssr: false,
  loading: () => null,
});

function getInitialDimensions() {
  if (typeof window !== 'undefined') {
    return { width: window.innerWidth, height: window.innerHeight };
  }
  return { width: 0, height: 0 };
}

export default function ConfettiAnimation() {
  const [showConfetti, setShowConfetti] = useState(true);
  const [dimensions] = useState(getInitialDimensions);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Setting mounted state after hydration is a standard pattern to avoid hydration mismatches
    setMounted(true);
    // Hide confetti after animation completes (setState in callback is allowed)
    const timer = setTimeout(() => {
      setShowConfetti(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  // Don't render anything until mounted (prevents hydration mismatch)
  if (!mounted || !showConfetti || dimensions.width === 0) {
    return null;
  }

  return (
    <div className={styles.confettiWrapper}>
      <Confetti
        width={dimensions.width}
        height={dimensions.height}
        numberOfPieces={150}
        recycle={false}
        run={true}
      />
    </div>
  );
}
