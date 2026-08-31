import React from "react";
import { useCurrentFrame, spring, useVideoConfig, interpolate } from "remotion";
import { CyberCanvas } from "../components/CyberCanvas";
import { OpenAILogo, ClaudeLogo, GeminiLogo, DeepSeekLogo } from "../components/AILogos";
import { TrendingUp, BarChart3 } from "lucide-react";

export const Scene2TitansGrid: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const anim = spring({ frame, fps, config: { damping: 14 } });

  const titans = [
    { name: "OpenAI", sub: "GPT-4o / Astra / o3", logo: <OpenAILogo size={52} color="#10b981" />, color: "#10b981", claim: "91.8% MMLU" },
    { name: "Anthropic", sub: "Claude 3.7 / Fable", logo: <ClaudeLogo size={52} color="#f59e0b" />, color: "#f59e0b", claim: "65.3% SWE-Bench" },
    { name: "Google", sub: "Gemini 3.7 / Flash", logo: <GeminiLogo size={52} color="#38bdf8" />, color: "#38bdf8", claim: "1588 Arena Elo" },
    { name: "DeepSeek", sub: "V3 / R1 Open Weights", logo: <DeepSeekLogo size={52} color="#0ea5e9" />, color: "#0ea5e9", claim: "97.3% MATH" },
  ];

  return (
    <CyberCanvas primaryGlow="#3b82f6" secondaryGlow="#6366f1">
      {/* Top Header */}
      <div style={{ position: "absolute", top: "40px", width: "100%", textAlign: "center" }}>
        <h2 style={{ fontSize: "44px", fontWeight: "900", color: "#ffffff", margin: "0 0 8px 0" }}>
          THE MARKETING WAR: FLOODED WITH BENCHMARK CLAIMS
        </h2>
        <div style={{ color: "#94a3b8", fontSize: "18px", fontWeight: "600" }}>
          Every release claims #1 on different cherry-picked metrics
        </div>
      </div>

      {/* 4-Titan Full-Screen Card Grid */}
      <div
        style={{
          position: "absolute",
          top: "52%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "28px",
          width: "1600px",
        }}
      >
        {titans.map((t, i) => {
          const cardSpring = spring({ frame: frame - i * 8, fps, config: { damping: 14 } });
          const translateY = interpolate(cardSpring, [0, 1], [60, 0]);
          const opacity = interpolate(cardSpring, [0, 1], [0, 1]);

          return (
            <div
              key={i}
              style={{
                background: "rgba(15, 23, 42, 0.8)",
                border: `2px solid ${t.color}55`,
                borderRadius: "24px",
                padding: "36px 28px",
                backdropFilter: "blur(20px)",
                boxShadow: `0 20px 40px rgba(0,0,0,0.6), 0 0 30px ${t.color}22`,
                transform: `translateY(${translateY}px)`,
                opacity,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
              }}
            >
              {/* Logo Emblem */}
              <div
                style={{
                  width: "88px",
                  height: "88px",
                  borderRadius: "24px",
                  background: `${t.color}15`,
                  border: `1px solid ${t.color}44`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "20px",
                  boxShadow: `0 0 25px ${t.color}33`,
                }}
              >
                {t.logo}
              </div>

              <div style={{ fontSize: "28px", fontWeight: "800", color: "#f8fafc", marginBottom: "4px" }}>
                {t.name}
              </div>
              <div style={{ fontSize: "15px", color: "#94a3b8", marginBottom: "24px", fontWeight: "600" }}>
                {t.sub}
              </div>

              {/* Marketing Claim Tag */}
              <div
                style={{
                  width: "100%",
                  background: "rgba(0, 0, 0, 0.4)",
                  border: `1px solid ${t.color}44`,
                  borderRadius: "14px",
                  padding: "16px 12px",
                }}
              >
                <div style={{ fontSize: "13px", color: "#94a3b8", fontWeight: "700", marginBottom: "4px" }}>
                  CLAIMED HIGHLIGHT
                </div>
                <div style={{ fontSize: "24px", fontWeight: "900", color: t.color }}>
                  {t.claim}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </CyberCanvas>
  );
};
