"use client";

import ColorBends from "./ColorBends";

const COLOR_PALETTES = {
  hero: ["#16a34a", "#2563eb", "#38bdf8", "#bbf7d0"],
  civic: ["#0284c7", "#0369a1", "#38bdf8", "#e0f2fe"],
  flood: ["#0c4a6e", "#0369a1", "#0284c7", "#7dd3fc"],
  subtle: ["#16a34a", "#22c55e", "#86efac", "#f0fdf4"],
};

/**
 * AnimatedBackground — Reusable background wrapper primitive for QuickSewa
 */
export default function AnimatedBackground({
  children,
  variant = "hero",
  colors,
  speed = 0.5,
  intensity = 0.5,
  opacity = 0.45,
  disabled = false,
  className = "",
  style = {},
  ...props
}) {
  const activeColors = colors || COLOR_PALETTES[variant] || COLOR_PALETTES.hero;

  return (
    <div
      className={`animated-background-wrapper ${className}`}
      style={{
        position: "relative",
        width: "100%",
        overflow: "hidden",
        ...style,
      }}
      {...props}
    >
      <ColorBends
        colors={activeColors}
        speed={speed}
        warp={0.3 * intensity}
        opacity={opacity}
        disabled={disabled}
      />
      <div
        className="animated-background-content"
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
        }}
      >
        {children}
      </div>
    </div>
  );
}
