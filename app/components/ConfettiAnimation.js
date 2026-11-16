"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import styles from "../page.module.css";

// Dynamically import confetti only on client side to reduce initial bundle size
const Confetti = dynamic(() => import("react-confetti"), {
  ssr: false,
  loading: () => null,
});

export default function ConfettiAnimation() {
  const [showConfetti, setShowConfetti] = useState(true);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    // Set dimensions on client side
    setDimensions({ width: window.innerWidth, height: window.innerHeight });

    // Hide confetti after animation completes
    const timer = setTimeout(() => {
      setShowConfetti(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  if (!showConfetti || dimensions.width === 0) {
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