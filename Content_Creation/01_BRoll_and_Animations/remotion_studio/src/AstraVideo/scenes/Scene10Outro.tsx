import React from "react";
import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { CyberBackground } from "../components/CyberBackground";
import { Sparkles, ThumbsUp, Bell, ArrowRight, Bot } from "lucide-react";

export const Scene10Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const buttonPop = spring({ frame: frame - 20, fps, config: { damping: 12 } });

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      <CyberBackground glowColor="#10b981" />

      {/* Main Container */}
      <div
        style={{
          position: "absolute",
          top: "48%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Futuristic Glowing Sphere Icon */}
        <div
          style={{
            width: "120px",
            height: "120px",
            borderRadius: "32px",
            background: "linear-gradient(135deg, #10b981 0%, #3b82f6 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 0 60px rgba(16, 185, 129, 0.6)",
            marginBottom: "28px",
          }}
        >
          <Bot size={60} color="#ffffff" />
        </div>

        <h1
          style={{
            fontSize: "68px",
            fontWeight: "900",
            letterSpacing: "-2px",
            margin: "0 0 16px 0",
            background: "linear-gradient(180deg, #ffffff 40%, #94a3b8 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          THE ERA OF AGENTIC SIMULATION
        </h1>

        <p style={{ color: "#94a3b8", fontSize: "24px", maxWidth: "900px", lineHeight: "1.6", margin: "0 0 40px 0" }}>
          From passive chatbots to autonomous 3D world simulators & software architects.
        </p>

        {/* Subscribe & Like CTA Box */}
        <div
          style={{
            display: "flex",
            gap: "24px",
            transform: `scale(${interpolate(buttonPop, [0, 1], [0.8, 1])})`,
            opacity: interpolate(buttonPop, [0, 1], [0, 1]),
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              background: "#ef4444",
              color: "#ffffff",
              padding: "18px 36px",
              borderRadius: "16px",
              fontSize: "22px",
              fontWeight: "800",
              boxShadow: "0 10px 30px rgba(239, 68, 68, 0.5)",
            }}
          >
            <Bell size={24} />
            <span>SUBSCRIBE FOR DAILY AI DEEP DIVES</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              background: "rgba(255, 255, 255, 0.1)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              color: "#ffffff",
              padding: "18px 32px",
              borderRadius: "16px",
              fontSize: "22px",
              fontWeight: "700",
              backdropFilter: "blur(12px)",
            }}
          >
            <ThumbsUp size={24} />
            <span>LIKE & SHARE</span>
          </div>
        </div>
      </div>

      {/* Bottom Sources Notice */}
      <div
        style={{
          position: "absolute",
          bottom: "36px",
          width: "100%",
          textAlign: "center",
          color: "#64748b",
          fontSize: "16px",
          fontWeight: "600",
        }}
      >
        ALL ORIGINAL TWEETS & DEMO REPOSITORIES ARE LINKED IN THE DESCRIPTION
      </div>
    </div>
  );
};
