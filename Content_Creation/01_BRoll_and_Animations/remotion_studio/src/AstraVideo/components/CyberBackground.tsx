import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

export const CyberBackground: React.FC<{ glowColor?: string }> = ({
  glowColor = "#10b981",
}) => {
  const frame = useCurrentFrame();

  const gridMoveY = (frame * 1.5) % 80;
  const gridMoveX = (frame * 0.5) % 80;
  const pulseOpacity = interpolate(
    Math.sin(frame / 25),
    [-1, 1],
    [0.15, 0.35]
  );

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: "#05070d",
        overflow: "hidden",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Dynamic Grid */}
      <div
        style={{
          position: "absolute",
          inset: "-100px",
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          transform: `translate(${gridMoveX}px, ${gridMoveY}px)`,
        }}
      />

      {/* Radial Glow Circles */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "20%",
          width: "700px",
          height: "700px",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${glowColor} 0%, transparent 70%)`,
          opacity: pulseOpacity,
          filter: "blur(120px)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: "10%",
          right: "15%",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: "radial-gradient(circle, #6366f1 0%, transparent 70%)",
          opacity: pulseOpacity * 0.8,
          filter: "blur(100px)",
          pointerEvents: "none",
        }}
      />

      {/* Ambient Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at center, transparent 40%, rgba(5, 7, 13, 0.85) 100%)",
        }}
      />
    </div>
  );
};
