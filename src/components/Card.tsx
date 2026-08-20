import React from "react";

interface CardProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
  /** Accent color for the top highlight bar */
  accent?: string;
}

/**
 * A glassy dark panel inspired by the "ADMIN TASKS" checklist box
 * from Among Us. Slightly rounded corners, frosted glass effect,
 * optional title bar with accent color.
 */
export default function Card({
  children,
  title,
  className = "",
  accent,
}: CardProps) {
  return (
    <div
      className={`
        relative overflow-hidden
        glass-panel-strong
        p-5 md:p-6
        shadow-lg shadow-black/30
        ${className}
      `}
    >
      {/* Top accent bar */}
      <div
        className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
        style={{
          background: accent || "linear-gradient(90deg, #C51111 0%, #ED5F21 100%)",
        }}
      />

      {title && (
        <div className="mb-4">
          <h3
            className="
              font-display font-bold text-lg md:text-xl
              uppercase tracking-wider text-crew-white
            "
            style={{ fontVariant: "small-caps" }}
          >
            {/* Decorative square before title, like the poster */}
            <span className="inline-block w-3 h-3 mr-2 border-2 border-crew-red bg-transparent rounded-sm align-middle" />
            {title}
          </h3>
          <div className="mt-2 h-px bg-glass-border" />
        </div>
      )}

      <div className="relative z-10">{children}</div>
    </div>
  );
}
