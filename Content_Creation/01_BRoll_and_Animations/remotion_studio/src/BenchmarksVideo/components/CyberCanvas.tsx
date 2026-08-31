import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

export const CyberCanvas: React.FC<{
  primaryGlow?: string;
  secondaryGlow?: string;
  gridSpeed?: number;
  children?: React.ReactNode;
}> = ({
  primaryGlow = "#3b82f6",
  secondaryGlow = "#8b5cf6",
  gridSpeed = 1.2,
  children,
}) => {
  const frame = useCurrentFrame();

  const gridY = (frame * gridSpeed) % 80;
  const pulse = interpolate(Math.sin(frame / 20), [-1, 1], [0.2, 0.45]);

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: "#030712",
        overflow: "hidden",
        fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      {/* 3D Perspective Floor Grid */}
      <div
        style={{
          position: "absolute",
          inset: "-120px",
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          transform: `translateY(${gridY}px)`,
        }}
      />

      {/* Primary Radial Glow */}
      <div
        style={{
          position: "absolute",
          top: "15%",
          left: "15%",
          width: "800px",
          height: "800px",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${primaryGlow} 0%, transparent 70%)`,
          opacity: pulse,
          filter: "blur(140px)",
          pointerEvents: "none",
        }}
      />

      {/* Secondary Radial Glow */}
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          right: "15%",
          width: "700px",
          height: "700px",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${secondaryGlow} 0%, transparent 70%)`,
          opacity: pulse * 0.9,
          filter: "blur(120px)",
          pointerEvents: "none",
        }}
      />

      {/* Ambient Vignette Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at center, transparent 35%, rgba(3, 7, 18, 0.88) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Content Container */}
      <div style={{ position: "relative", zIndex: 10, width: "100%", height: "100%" }}>
        {children}
      </div>
    </div>
  );
};
