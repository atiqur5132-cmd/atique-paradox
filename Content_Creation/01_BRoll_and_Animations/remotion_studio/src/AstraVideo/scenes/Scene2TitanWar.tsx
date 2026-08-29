import React from "react";
import { useCurrentFrame, spring, useVideoConfig, interpolate } from "remotion";
import { CyberBackground } from "../components/CyberBackground";
import { Zap, ShieldAlert, Cpu, Swords } from "lucide-react";

export const Scene2TitanWar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const card1 = spring({ frame: frame - 10, fps, config: { damping: 14 } });
  const card2 = spring({ frame: frame - 25, fps, config: { damping: 14 } });
  const card3 = spring({ frame: frame - 40, fps, config: { damping: 14 } });

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      <CyberBackground glowColor="#6366f1" />

      {/* Top Header */}
      <div style={{ position: "absolute", top: "50px", width: "100%", textAlign: "center" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            background: "rgba(99, 102, 241, 0.15)",
            border: "1px solid rgba(99, 102, 241, 0.4)",
            padding: "8px 20px",
            borderRadius: "999px",
            color: "#a5b4fc",
            fontSize: "15px",
            fontWeight: "700",
            letterSpacing: "2px",
            marginBottom: "12px",
          }}
        >
          <Swords size={18} /> THE AI TITAN WAR 2026
        </div>
        <h2 style={{ fontSize: "52px", fontWeight: "900", color: "#ffffff", margin: 0 }}>
          OpenAI Under Extreme Competitive Pressure
        </h2>
      </div>

      {/* 3 Titan Comparison Cards */}
      <div
        style={{
          position: "absolute",
          top: "52%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          display: "flex",
          gap: "36px",
          width: "1500px",
          justifyContent: "center",
        }}
      >
        {/* Card 1: Anthropic Claude 3.7 */}
        <div
          style={{
            flex: 1,
            background: "rgba(30, 27, 46, 0.8)",
            border: "1px solid rgba(217, 119, 6, 0.4)",
            borderRadius: "24px",
            padding: "36px",
            transform: `translateY(${interpolate(card1, [0, 1], [80, 0])}px)`,
            opacity: interpolate(card1, [0, 1], [0, 1]),
            boxShadow: "0 20px 40px rgba(0,0,0,0.5), 0 0 30px rgba(217, 119, 6, 0.15)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
            <span style={{ fontSize: "28px", fontWeight: "800", color: "#fbbf24" }}>Claude 3.7 Sonnet</span>
            <span style={{ background: "rgba(217, 119, 6, 0.2)", color: "#f59e0b", padding: "4px 12px", borderRadius: "8px", fontSize: "14px", fontWeight: "700" }}>HYBRID REASONING</span>
          </div>
          <p style={{ color: "#cbd5e1", fontSize: "18px", lineHeight: "1.5" }}>
            Dominating autonomous coding with granular thinking budget and high-speed multi-file refactoring.
          </p>
          <div style={{ marginTop: "24px", padding: "16px", background: "rgba(0,0,0,0.3)", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.06)" }}>
            <div style={{ color: "#94a3b8", fontSize: "14px" }}>SWE-Bench Verified</div>
            <div style={{ color: "#fbbf24", fontSize: "28px", fontWeight: "800" }}>65.3%</div>
          </div>
        </div>

        {/* Card 2: DeepSeek V3 / R1 */}
        <div
          style={{
            flex: 1,
            background: "rgba(15, 23, 42, 0.8)",
            border: "1px solid rgba(56, 189, 248, 0.4)",
            borderRadius: "24px",
            padding: "36px",
            transform: `translateY(${interpolate(card2, [0, 1], [80, 0])}px)`,
            opacity: interpolate(card2, [0, 1], [0, 1]),
            boxShadow: "0 20px 40px rgba(0,0,0,0.5), 0 0 30px rgba(56, 189, 248, 0.15)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
            <span style={{ fontSize: "28px", fontWeight: "800", color: "#38bdf8" }}>DeepSeek V3 / R1</span>
            <span style={{ background: "rgba(56, 189, 248, 0.2)", color: "#38bdf8", padding: "4px 12px", borderRadius: "8px", fontSize: "14px", fontWeight: "700" }}>OPEN WEIGHTS</span>
          </div>
          <p style={{ color: "#cbd5e1", fontSize: "18px", lineHeight: "1.5" }}>
            Driving API token pricing to near-zero with open architecture, pressuring proprietary models globally.
          </p>
          <div style={{ marginTop: "24px", padding: "16px", background: "rgba(0,0,0,0.3)", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.06)" }}>
            <div style={{ color: "#94a3b8", fontSize: "14px" }}>API Pricing / 1M Tokens</div>
            <div style={{ color: "#38bdf8", fontSize: "28px", fontWeight: "800" }}>$0.14</div>
          </div>
        </div>

        {/* Card 3: OpenAI Project Astra */}
        <div
          style={{
            flex: 1.1,
            background: "rgba(6, 78, 59, 0.4)",
            border: "2px solid #10b981",
            borderRadius: "24px",
            padding: "36px",
            transform: `translateY(${interpolate(card3, [0, 1], [80, 0])}px) scale(1.04)`,
            opacity: interpolate(card3, [0, 1], [0, 1]),
            boxShadow: "0 25px 50px rgba(0,0,0,0.7), 0 0 50px rgba(16, 185, 129, 0.3)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
            <span style={{ fontSize: "30px", fontWeight: "900", color: "#34d399" }}>OpenAI Astra</span>
            <span style={{ background: "#10b981", color: "#064e3b", padding: "4px 14px", borderRadius: "8px", fontSize: "14px", fontWeight: "900" }}>NEXT FRONTIER</span>
          </div>
          <p style={{ color: "#e2e8f0", fontSize: "18px", lineHeight: "1.5" }}>
            The counter-offensive: 3D spatial reasoning, 1-shot full-stack game engines, and test-time recursive logic.
          </p>
          <div style={{ marginTop: "24px", padding: "16px", background: "rgba(0,0,0,0.4)", borderRadius: "12px", border: "1px solid rgba(16, 185, 129, 0.4)" }}>
            <div style={{ color: "#a7f3d0", fontSize: "14px" }}>SWE-Bench Projection</div>
            <div style={{ color: "#34d399", fontSize: "32px", fontWeight: "900" }}>&gt; 70.0% 👑</div>
          </div>
        </div>
      </div>
    </div>
  );
};
