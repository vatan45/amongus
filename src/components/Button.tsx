import React from "react";

type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
  /** Optional crewmate accent color override */
  accentColor?: string;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: `
    bg-crew-red text-white
    shadow-[0_4px_0_0_#8B0A0A,0_6px_12px_rgba(197,17,17,0.35)]
    hover:shadow-[0_2px_0_0_#8B0A0A,0_3px_8px_rgba(197,17,17,0.4)]
    hover:translate-y-[2px]
    active:shadow-[0_0px_0_0_#8B0A0A,0_1px_4px_rgba(197,17,17,0.3)]
    active:translate-y-[4px]
  `,
  secondary: `
    bg-space-600 text-crew-white
    shadow-[0_4px_0_0_#191D38,0_6px_12px_rgba(0,0,0,0.3)]
    hover:shadow-[0_2px_0_0_#191D38,0_3px_8px_rgba(0,0,0,0.35)]
    hover:translate-y-[2px]
    active:shadow-[0_0px_0_0_#191D38,0_1px_4px_rgba(0,0,0,0.25)]
    active:translate-y-[4px]
    hover:bg-space-500
  `,
  danger: `
    bg-crew-orange text-white
    shadow-[0_4px_0_0_#B84818,0_6px_12px_rgba(237,95,33,0.35)]
    hover:shadow-[0_2px_0_0_#B84818,0_3px_8px_rgba(237,95,33,0.4)]
    hover:translate-y-[2px]
    active:shadow-[0_0px_0_0_#B84818,0_1px_4px_rgba(237,95,33,0.3)]
    active:translate-y-[4px]
  `,
  ghost: `
    bg-transparent text-crew-white
    border-2 border-glass-border
    hover:bg-glass-hover
    shadow-none
    hover:translate-y-0
    active:translate-y-0
  `,
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm rounded-xl",
  md: "px-6 py-3 text-base rounded-xl",
  lg: "px-8 py-4 text-lg rounded-2xl",
};

/**
 * Chunky 3D-style button with a "pressed" interaction feel.
 * Uses box-shadow for the raised edge, translating down on hover/active.
 */
export default function Button({
  variant = "primary",
  size = "md",
  children,
  className = "",
  accentColor,
  style,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`
        inline-flex items-center justify-center
        font-display font-bold uppercase tracking-wider
        transition-all duration-150 ease-out
        cursor-pointer select-none
        disabled:opacity-50 disabled:cursor-not-allowed disabled:translate-y-0
        ${VARIANT_CLASSES[variant]}
        ${SIZE_CLASSES[size]}
        ${className}
      `}
      style={{
        ...(accentColor
          ? {
              backgroundColor: accentColor,
            }
          : {}),
        ...style,
      }}
      {...props}
    >
      {children}
    </button>
  );
}
