import React from "react";
import { useCurrentFrame, spring, useVideoConfig, interpolate } from "remotion";
import { CyberCanvas } from "../components/CyberCanvas";
import { Trophy, CheckCheck, Sparkles, Award } from "lucide-react";

export const Scene8SWEBenchVictory: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const barAnim = spring({ frame: frame - 10, fps, config: { damping: 14 } });

  return (
    <CyberCanvas primaryGlow="#10b981" secondaryGlow="#059669">
      {/* Top Header */}
      <div style={{ position: "absolute", top: "50px", width: "100%", textAlign: "center" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            background: "rgba(16, 185, 129, 0.2)",
            border: "1px solid rgba(16, 185, 129, 0.5)",
            padding: "8px 22px",
            borderRadius: "999px",
            color: "#34d399",
            fontSize: "15px",
            fontWeight: "800",
            letterSpacing: "2px",
            marginBottom: "12px",
          }}
        >
          <Trophy size={18} /> THE GOLD STANDARD FOR AI AGENTS
        </div>
        <h2 style={{ fontSize: "52px", fontWeight: "900", color: "#ffffff", margin: 0 }}>
          SWE-BENCH VERIFIED: 70%+ IS AUTONOMOUS TERRITORY
        </h2>
      </div>

      {/* Full-Screen Score Victory Showcase */}
      <div
        style={{
          position: "absolute",
          top: "54%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "1500px",
          background: "rgba(15, 23, 42, 0.85)",
          border: "2px solid rgba(16, 185, 129, 0.5)",
          borderRadius: "24px",
          padding: "44px",
          boxShadow: "0 25px 50px rgba(0,0,0,0.8), 0 0 50px rgba(16, 185, 129, 0.25)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "36px" }}>
          <div>
            <div style={{ fontSize: "32px", fontWeight: "900", color: "#f8fafc" }}>
              GENUINE SOFTWARE ENGINEERING CAPABILITY
            </div>
            <div style={{ color: "#94a3b8", fontSize: "16px", marginTop: "4px" }}>
              Multi-file repo navigation, bug resolution, and zero regression
            </div>
          </div>
          <div style={{ fontSize: "44px", fontWeight: "900", color: "#34d399" }}>
            70%+ 👑
          </div>
        </div>

        {/* Comparison Tier Bars */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          {[
            { label: "Frontier Reasoning Models (Astra / Claude / o3)", score: 72, color: "#10b981", tag: "JUNIOR DEVELOPER LEVEL" },
            { label: "Standard Frontier Flagships (Base Models)", score: 48, color: "#38bdf8", tag: "BASIC REPAIR" },
            { label: "Early LLMs (GPT-3.5 / Llama 2)", score: 14, color: "#64748b", tag: "SYNTAX ONLY" },
          ].map((tier, i) => {
            const currentW = interpolate(barAnim, [0, 1], [0, (tier.score / 80) * 100]);
            return (
              <div key={i}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", fontSize: "16px", fontWeight: "700" }}>
                  <span style={{ color: "#e2e8f0" }}>{tier.label}</span>
                  <span style={{ color: tier.color, fontWeight: "800" }}>
                    {tier.score}% ({tier.tag})
                  </span>
                </div>
                <div style={{ width: "100%", height: "22px", background: "rgba(255,255,255,0.06)", borderRadius: "999px", overflow: "hidden" }}>
                  <div
                    style={{
                      width: `${currentW}%`,
                      height: "100%",
                      background: tier.color,
                      borderRadius: "999px",
                      boxShadow: i === 0 ? "0 0 25px #10b981" : "none",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </CyberCanvas>
  );
};
