import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export interface ViralShortProps {
  hookText: string;
  subText: string;
  codeSnippet: string;
  badgeText: string;
}

export const ViralShort: React.FC<ViralShortProps> = ({
  hookText = "STOP SCROLLING!",
  subText = "This AI tool builds whole apps in seconds",
  codeSnippet = "const ai = new NeuralEngine();\nawait ai.generateExperience();",
  badgeText = "2026 DEVELOPER SECRET",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Spring animation for Badge
  const badgeScale = spring({
    frame,
    fps,
    config: { damping: 12, mass: 0.5, stiffness: 100 },
  });

  // Spring animation for Main Hook Text
  const titleScale = spring({
    frame: frame - 10,
    fps,
    config: { damping: 10, mass: 0.6, stiffness: 120 },
  });

  // Fade and slide for subtitle
  const subOpacity = interpolate(frame, [25, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const subTranslateY = interpolate(frame, [25, 40], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Code box popup
  const codeScale = spring({
    frame: frame - 45,
    fps,
    config: { damping: 14, mass: 0.8, stiffness: 90 },
  });

  // Pulsing glow animation
  const glowIntensity = Math.sin(frame / 6) * 15 + 35;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#080a12",
        color: "#ffffff",
        fontFamily: "'Inter', sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px",
        overflow: "hidden",
      }}
    >
      {/* Background radial gradient */}
      <div
        style={{
          position: "absolute",
          width: "800px",
          height: "800px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,242,255,0.15) 0%, rgba(0,0,0,0) 70%)",
          filter: "blur(40px)",
          top: "30%",
        }}
      />

      {/* Top Badge */}
      <div
        style={{
          transform: `scale(${Math.max(0, badgeScale)})`,
          background: "rgba(0, 242, 255, 0.12)",
          border: "2px solid #00f2ff",
          color: "#00f2ff",
          padding: "12px 28px",
          borderRadius: "999px",
          fontSize: "28px",
          fontWeight: 800,
          letterSpacing: "3px",
          textTransform: "uppercase",
          boxShadow: `0 0 ${glowIntensity}px rgba(0, 242, 255, 0.5)`,
          marginBottom: "40px",
        }}
      >
        ⚡ {badgeText}
      </div>

      {/* Main Title Hook */}
      <h1
        style={{
          transform: `scale(${Math.max(0, titleScale)})`,
          fontSize: "84px",
          fontWeight: 900,
          textAlign: "center",
          lineHeight: 1.05,
          letterSpacing: "-2px",
          textTransform: "uppercase",
          color: "#ffffff",
          textShadow: "0 10px 40px rgba(0,0,0,0.8)",
          margin: "0 0 20px 0",
        }}
      >
        {hookText}
      </h1>

      {/* Subtitle */}
      <p
        style={{
          opacity: subOpacity,
          transform: `translateY(${subTranslateY}px)`,
          fontSize: "36px",
          fontWeight: 600,
          textAlign: "center",
          color: "#94a3b8",
          maxWidth: "850px",
          lineHeight: 1.4,
          margin: "0 0 50px 0",
        }}
      >
        {subText}
      </p>

      {/* Code Box */}
      <div
        style={{
          transform: `scale(${Math.max(0, codeScale)})`,
          background: "rgba(15, 23, 42, 0.9)",
          border: "2px solid rgba(255, 255, 255, 0.15)",
          borderRadius: "24px",
          padding: "36px",
          width: "100%",
          maxWidth: "850px",
          boxShadow: "0 25px 60px rgba(0,0,0,0.8), 0 0 30px rgba(0, 242, 255, 0.2)",
          backdropFilter: "blur(20px)",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "12px",
            marginBottom: "24px",
          }}
        >
          <div style={{ width: "18px", height: "18px", borderRadius: "50%", background: "#ef4444" }} />
          <div style={{ width: "18px", height: "18px", borderRadius: "50%", background: "#f59e0b" }} />
          <div style={{ width: "18px", height: "18px", borderRadius: "50%", background: "#10b981" }} />
        </div>
        <pre
          style={{
            fontFamily: "'Fira Code', monospace",
            fontSize: "32px",
            color: "#38bdf8",
            margin: 0,
            whiteSpace: "pre-wrap",
            lineHeight: 1.5,
          }}
        >
          <code>{codeSnippet}</code>
        </pre>
      </div>
    </AbsoluteFill>
  );
};
