import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { CyberBackground } from "../components/CyberBackground";
import { Flame, Sparkles, Radio } from "lucide-react";

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleScale = spring({
    frame,
    fps,
    config: { damping: 12, mass: 0.7 },
  });

  const floatY = Math.sin(frame / 20) * 12;
  const glowIntensity = interpolate(Math.sin(frame / 15), [-1, 1], [0.6, 1]);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      <CyberBackground glowColor="#10b981" />

      {/* Top Ticker: Live AI Leak Alert */}
      <div
        style={{
          position: "absolute",
          top: "48px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          alignItems: "center",
          gap: "12px",
          background: "rgba(239, 68, 68, 0.15)",
          border: "1px solid rgba(239, 68, 68, 0.4)",
          padding: "8px 24px",
          borderRadius: "999px",
          backdropFilter: "blur(12px)",
        }}
      >
        <span
          style={{
            width: "10px",
            height: "10px",
            borderRadius: "50%",
            backgroundColor: "#ef4444",
            boxShadow: "0 0 10px #ef4444",
            animation: "pulse 1.5s infinite",
          }}
        />
        <span style={{ color: "#f87171", fontSize: "15px", fontWeight: "700", letterSpacing: "1.5px" }}>
          LIVE FRONTIER LEAK ALERT
        </span>
        <span style={{ color: "#94a3b8", fontSize: "14px" }}>| X Community Trending</span>
      </div>

      {/* Main Center Stage: Glowing OpenAI Astra Hologram */}
      <div
        style={{
          position: "absolute",
          top: "45%",
          left: "50%",
          transform: `translate(-50%, -50%) translateY(${floatY}px) scale(${titleScale})`,
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Hologram Emblem */}
        <div
          style={{
            width: "140px",
            height: "140px",
            borderRadius: "36px",
            background: "linear-gradient(135deg, #10b981 0%, #064e3b 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: `0 0 ${70 * glowIntensity}px rgba(16, 185, 129, 0.6), inset 0 0 20px rgba(255,255,255,0.4)`,
            marginBottom: "32px",
            border: "2px solid rgba(255, 255, 255, 0.3)",
          }}
        >
          <Sparkles size={70} color="#ffffff" />
        </div>

        {/* Big Title */}
        <h1
          style={{
            fontSize: "82px",
            fontWeight: "900",
            letterSpacing: "-2px",
            margin: "0 0 12px 0",
            background: "linear-gradient(180deg, #ffffff 30%, #94a3b8 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textShadow: "0 20px 40px rgba(0,0,0,0.8)",
          }}
        >
          PROJECT ASTRA
        </h1>

        <div
          style={{
            fontSize: "30px",
            fontWeight: "700",
            color: "#34d399",
            letterSpacing: "4px",
            textTransform: "uppercase",
            marginBottom: "24px",
            textShadow: "0 0 25px rgba(52, 211, 153, 0.5)",
          }}
        >
          OpenAI's Secret Frontier Model Leaked
        </div>

        {/* Tag Pill row */}
        <div style={{ display: "flex", gap: "16px" }}>
          {["#OpenAIAstra", "#NextGenCoding", "#3DPhysics", "#SWEbench70"].map((tag, i) => (
            <div
              key={i}
              style={{
                background: "rgba(255, 255, 255, 0.06)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                padding: "8px 18px",
                borderRadius: "12px",
                color: "#cbd5e1",
                fontSize: "16px",
                fontWeight: "600",
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Status Bar */}
      <div
        style={{
          position: "absolute",
          bottom: "40px",
          left: "60px",
          right: "60px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          color: "#64748b",
          fontSize: "16px",
          fontWeight: "600",
          borderTop: "1px solid rgba(255, 255, 255, 0.08)",
          paddingTop: "20px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#38bdf8" }}>
          <Radio size={20} />
          <span>BROADCASTING FRONTIER ANALYSIS</span>
        </div>
        <div>SOURCE: X DEVELOPER COMMUNITY LEAKS</div>
      </div>
    </div>
  );
};
