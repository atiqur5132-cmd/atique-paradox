import React from "react";
import { useCurrentFrame } from "remotion";
import { CyberCanvas } from "../components/CyberCanvas";
import { Swords, Eye, Trophy, Vote } from "lucide-react";

export const Scene9LMSYSArena: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <CyberCanvas primaryGlow="#f59e0b" secondaryGlow="#38bdf8">
      {/* Top Header */}
      <div style={{ position: "absolute", top: "45px", width: "100%", textAlign: "center" }}>
        <div style={{ color: "#fbbf24", fontSize: "16px", fontWeight: "800", letterSpacing: "2px", marginBottom: "8px" }}>
          BENCHMARK #3 · THE BLIND HUMAN ARENA
        </div>
        <h2 style={{ fontSize: "52px", fontWeight: "900", color: "#ffffff", margin: "0 0 8px 0" }}>
          LMSYS CHATBOT ARENA: THE ELO CHESS RATING
        </h2>
        <div style={{ color: "#94a3b8", fontSize: "18px" }}>
          Crowdsourced blind A/B testing powered by competitive matchmaking
        </div>
      </div>

      {/* Full-Screen Blind Battle Stage */}
      <div
        style={{
          position: "absolute",
          top: "54%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          display: "flex",
          gap: "36px",
          width: "1580px",
        }}
      >
        {/* Model A Box */}
        <div
          style={{
            flex: 1,
            background: "rgba(15, 23, 42, 0.85)",
            border: "2px solid rgba(56, 189, 248, 0.4)",
            borderRadius: "24px",
            padding: "36px",
            boxShadow: "0 20px 40px rgba(0,0,0,0.6)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
            <span style={{ fontSize: "28px", fontWeight: "900", color: "#38bdf8" }}>🤖 MODEL A (ANONYMOUS)</span>
            <span style={{ background: "rgba(56, 189, 248, 0.15)", color: "#38bdf8", padding: "4px 12px", borderRadius: "6px", fontSize: "13px", fontWeight: "800" }}>BLIND PROMPT</span>
          </div>
          <div style={{ background: "rgba(0,0,0,0.4)", padding: "20px", borderRadius: "12px", color: "#cbd5e1", fontSize: "16px", lineHeight: "1.6", marginBottom: "24px" }}>
            "Write a Python script to calculate the trajectory of a spacecraft with atmospheric drag..."
          </div>
          <button style={{ width: "100%", padding: "16px", background: "#0284c7", color: "#ffffff", border: "none", borderRadius: "12px", fontSize: "18px", fontWeight: "800", cursor: "pointer" }}>
            👉 VOTE MODEL A IS BETTER
          </button>
        </div>

        {/* Center VS Emblem */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: "12px" }}>
          <div style={{ width: "70px", height: "70px", borderRadius: "50%", background: "#f59e0b", color: "#000", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "900", fontSize: "24px", boxShadow: "0 0 30px #f59e0b" }}>
            VS
          </div>
          <span style={{ color: "#94a3b8", fontSize: "13px", fontWeight: "700" }}>BLIND A/B</span>
        </div>

        {/* Model B Box */}
        <div
          style={{
            flex: 1,
            background: "rgba(15, 23, 42, 0.85)",
            border: "2px solid rgba(168, 85, 247, 0.4)",
            borderRadius: "24px",
            padding: "36px",
            boxShadow: "0 20px 40px rgba(0,0,0,0.6)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
            <span style={{ fontSize: "28px", fontWeight: "900", color: "#c084fc" }}>🤖 MODEL B (ANONYMOUS)</span>
            <span style={{ background: "rgba(168, 85, 247, 0.15)", color: "#c084fc", padding: "4px 12px", borderRadius: "6px", fontSize: "13px", fontWeight: "800" }}>BLIND PROMPT</span>
          </div>
          <div style={{ background: "rgba(0,0,0,0.4)", padding: "20px", borderRadius: "12px", color: "#cbd5e1", fontSize: "16px", lineHeight: "1.6", marginBottom: "24px" }}>
            "Here is the complete Runge-Kutta 4th order numerical integration equation..."
          </div>
          <button style={{ width: "100%", padding: "16px", background: "#7c3aed", color: "#ffffff", border: "none", borderRadius: "12px", fontSize: "18px", fontWeight: "800", cursor: "pointer" }}>
            👉 VOTE MODEL B IS BETTER
          </button>
        </div>
      </div>
    </CyberCanvas>
  );
};
