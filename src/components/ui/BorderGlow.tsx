"use client";

import React, { CSSProperties } from "react";
import "./BorderGlow.css";

export interface BorderGlowProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  edgeSensitivity?: number;
  glowColor?: string;
  backgroundColor?: string;
  borderRadius?: number;
  glowRadius?: number;
  glowIntensity?: number;
  coneSpread?: number;
  animated?: boolean;
  colors?: string[];
  fillOpacity?: number;
  style?: CSSProperties;
}

export default function BorderGlow({
  children,
  className = "",
  backgroundColor,
  borderRadius,
  style = {},
  // Unused legacy visual-effect props intentionally ignored for clean craft & zero pointer-move overhead
  edgeSensitivity: _edgeSensitivity,
  glowColor: _glowColor,
  glowRadius: _glowRadius,
  glowIntensity: _glowIntensity,
  coneSpread: _coneSpread,
  animated: _animated,
  colors: _colors,
  fillOpacity: _fillOpacity,
  ...restProps
}: BorderGlowProps) {
  const resolvedRadius =
    typeof borderRadius === "number" && borderRadius >= 8 ? borderRadius : 12;

  return (
    <div
      className={`border-glow-card ${className}`}
      style={
        {
          ...(backgroundColor ? { "--card-bg": backgroundColor } : {}),
          "--border-radius": `${resolvedRadius}px`,
          ...style,
        } as CSSProperties
      }
      {...restProps}
    >
      {children}
    </div>
  );
}
