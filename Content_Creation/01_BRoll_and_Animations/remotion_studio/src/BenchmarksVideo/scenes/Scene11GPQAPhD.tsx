import React from "react";
import { useCurrentFrame } from "remotion";
import { CyberCanvas } from "../components/CyberCanvas";
import { Atom, Search, Brain, CheckCircle2 } from "lucide-react";

export const Scene11GPQAPhD: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <CyberCanvas primaryGlow="#a855f7" secondaryGlow="#38bdf8">
      {/* Top Header */}
      <div style={{ position: "absolute", top: "45px", width: "100%", textAlign: "center" }}>
        <div style={{ color: "#c084fc", fontSize: "16px", fontWeight: "800", letterSpacing: "2px", marginBottom: "8px" }}>
          BENCHMARK #4 · PURE SCIENTIFIC REASONING
        </div>
        <h2 style={{ fontSize: "52px", fontWeight: "900", color: "#ffffff", margin: "0 0 8px 0" }}>
          GPQA DIAMOND: THE GOOGLE-PROOF PhD EXAM
        </h2>
        <div style={{ color: "#94a3b8", fontSize: "18px" }}>
          Graduate-Level questions written by PhDs in Quantum Physics & Molecular Biology
        </div>
      </div>

      {/* Full-Screen Comparison */}
      <div
        style={{
          position: "absolute",
          top: "54%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          display: "flex",
          gap: "40px",
          width: "1580px",
        }}
      >
        {/* Human with Google Search */}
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
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
            <Search size={32} color="#38bdf8" />
            <div>
              <div style={{ fontSize: "24px", fontWeight: "800", color: "#f8fafc" }}>HUMAN WITH GOOGLE</div>
              <div style={{ color: "#94a3b8", fontSize: "14px" }}>Unlimited Search Access</div>
            </div>
          </div>
          <div style={{ fontSize: "64px", fontWeight: "900", color: "#f87171", margin: "24px 0" }}>
            34.0%
          </div>
          <p style={{ color: "#cbd5e1", fontSize: "16px", lineHeight: "1.6" }}>
            Questions cannot be answered by copying and pasting into Google search without deep domain PhD physics derivations.
          </p>
        </div>

        {/* Frontier Reasoning AI */}
        <div
          style={{
            flex: 1.2,
            background: "rgba(30, 20, 45, 0.85)",
            border: "2px solid #a855f7",
            borderRadius: "24px",
            padding: "36px",
            boxShadow: "0 25px 50px rgba(0,0,0,0.8), 0 0 40px rgba(168, 85, 247, 0.3)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
            <Brain size={32} color="#c084fc" />
            <div>
              <div style={{ fontSize: "24px", fontWeight: "800", color: "#ffffff" }}>FRONTIER REASONING AI</div>
              <div style={{ color: "#c084fc", fontSize: "14px" }}>Autonomous Test-Time Reasoning</div>
            </div>
          </div>
          <div style={{ fontSize: "64px", fontWeight: "900", color: "#34d399", margin: "24px 0" }}>
            70.0%+ 👑
          </div>
          <p style={{ color: "#e2e8f0", fontSize: "16px", lineHeight: "1.6" }}>
            Operates at the mathematical problem-solving level of a domain research scientist in organic chemistry and physics.
          </p>
        </div>
      </div>
    </CyberCanvas>
  );
};
