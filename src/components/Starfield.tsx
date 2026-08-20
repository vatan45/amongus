import React from "react";

interface StarfieldProps {
  className?: string;
}

/**
 * Full-viewport fixed starfield background.
 * Uses pure CSS radial-gradient dots + twinkle animation.
 * No images, no canvas, no JS overhead.
 */
export default function Starfield({ className = "" }: StarfieldProps) {
  return (
    <>
      {/* Space gradient overlay */}
      <div
        className={`fixed inset-0 z-0 bg-space-gradient pointer-events-none ${className}`}
        aria-hidden="true"
      />
      {/* CSS star layers */}
      <div className="starfield" aria-hidden="true" />
    </>
  );
}
