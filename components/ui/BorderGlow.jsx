"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import "./BorderGlow.css";

/**
 * BorderGlow — Reusable UI primitive component for QuickSewa
 * Integrates React Bits spotlight hover glow with QuickSewa design system.
 */
export default function BorderGlow({
  children,
  className = "",
  variant = "primary",
  glowColor,
  glowColorSecondary,
  borderWidth = "2px",
  borderRadius = "var(--radius-md, 18px)",
  glowSize = "280px",
  glowOpacity = 0.45,
  animated = true,
  disabled = false,
  style = {},
  contentStyle = {},
  ...props
}) {
  const containerRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const rafIdRef = useRef(null);

  const handleMouseMove = useCallback(
    (e) => {
      if (!containerRef.current || disabled || typeof window === "undefined") return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }

      rafIdRef.current = requestAnimationFrame(() => {
        if (containerRef.current) {
          containerRef.current.style.setProperty("--mouse-x", `${x}px`);
          containerRef.current.style.setProperty("--mouse-y", `${y}px`);
        }
      });
    },
    [disabled],
  );

  const handleMouseEnter = useCallback(() => {
    if (!disabled) setIsHovered(true);
  }, [disabled]);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    if (rafIdRef.current && typeof window !== "undefined") {
      cancelAnimationFrame(rafIdRef.current);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (rafIdRef.current && typeof window !== "undefined") {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);

  // Compute CSS custom properties
  const customStyles = {
    "--border-glow-width": typeof borderWidth === "number" ? `${borderWidth}px` : borderWidth,
    "--border-glow-radius": typeof borderRadius === "number" ? `${borderRadius}px` : borderRadius,
    "--border-glow-size": typeof glowSize === "number" ? `${glowSize}px` : glowSize,
    "--border-glow-opacity": glowOpacity,
    ...(glowColor && { "--border-glow-color": glowColor }),
    ...(glowColorSecondary && { "--border-glow-color-secondary": glowColorSecondary }),
    ...style,
  };

  const wrapperClasses = [
    "border-glow-wrapper",
    isHovered ? "is-hovered" : "",
    animated && !disabled ? "is-animated" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={containerRef}
      className={wrapperClasses}
      data-variant={variant}
      style={customStyles}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      <div className="border-glow-content" style={contentStyle}>
        {children}
      </div>
    </div>
  );
}
