import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { CyberCanvas } from "../components/CyberCanvas";
import { XCircle, CheckCircle, AlertOctagon, Zap } from "lucide-react";

export const Scene5MMLUDeadPro: React.FC = () => {
  const frame = useCurrentFrame();

  const stampScale = interpolate(frame, [15, 30], [2.5, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <CyberCanvas primaryGlow="#ef4444" secondaryGlow="#10b981">
      {/* Top Header */}
      <div style={{ position: "absolute", top: "45px", width: "100%", textAlign: "center" }}>
        <h2 style={{ fontSize: "50px", fontWeight: "900", color: "#ffffff", margin: "0 0 8px 0" }}>
          WHY STANDARD MMLU IS DEAD
        </h2>
        <div style={{ color: "#94a3b8", fontSize: "18px" }}>
          Multiple-Choice Guessing vs 10-Option Deep Reasoning
        </div>
      </div>

      {/* Split Comparison */}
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
        {/* Left: Obsolete Standard MMLU */}
        <div
          style={{
            flex: 1,
            background: "rgba(30, 10, 15, 0.85)",
            border: "2px solid rgba(239, 68, 68, 0.5)",
            borderRadius: "24px",
            padding: "36px",
            position: "relative",
            overflow: "hidden",
            boxShadow: "0 20px 40px rgba(0,0,0,0.7), 0 0 35px rgba(239, 68, 68, 0.2)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
            <span style={{ fontSize: "28px", fontWeight: "900", color: "#f87171" }}>Standard MMLU (2020)</span>
            <span style={{ background: "rgba(239, 68, 68, 0.2)", color: "#fca5a5", padding: "4px 12px", borderRadius: "6px", fontSize: "13px", fontWeight: "800" }}>4 OPTIONS</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "24px", opacity: 0.7 }}>
            {["A) Simple Fact 1", "B) Simple Fact 2 (Correct)", "C) Simple Fact 3", "D) Simple Fact 4"].map((opt, i) => (
              <div key={i} style={{ padding: "12px 16px", background: "rgba(0,0,0,0.4)", borderRadius: "8px", color: "#e2e8f0", fontSize: "16px" }}>
                {opt}
              </div>
            ))}
          </div>

          <div style={{ color: "#fca5a5", fontSize: "16px", fontWeight: "700" }}>
            ❌ 25% Random Guess Baseline · Saturated at 90%+ · Training Data Contaminated
          </div>

          {/* Red Stamp Overlay */}
          <div
            style={{
              position: "absolute",
              top: "40%",
              left: "50%",
              transform: `translate(-50%, -50%) rotate(-12deg) scale(${stampScale})`,
              border: "6px solid #ef4444",
              color: "#ef4444",
              fontSize: "44px",
              fontWeight: "900",
              padding: "12px 28px",
              borderRadius: "16px",
              letterSpacing: "4px",
              textTransform: "uppercase",
              background: "rgba(0,0,0,0.85)",
              pointerEvents: "none",
            }}
          >
            SATURATED
          </div>
        </div>

        {/* Right: Modern MMLU-Pro */}
        <div
          style={{
            flex: 1,
            background: "rgba(6, 78, 59, 0.5)",
            border: "2px solid #10b981",
            borderRadius: "24px",
            padding: "36px",
            boxShadow: "0 20px 40px rgba(0,0,0,0.7), 0 0 35px rgba(16, 185, 129, 0.25)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
            <span style={{ fontSize: "28px", fontWeight: "900", color: "#34d399" }}>MMLU-Pro (Modern)</span>
            <span style={{ background: "#10b981", color: "#064e3b", padding: "4px 12px", borderRadius: "6px", fontSize: "13px", fontWeight: "900" }}>10 OPTIONS + REASONING</span>
          </div>

          <div style={{ background: "rgba(0,0,0,0.4)", borderRadius: "12px", padding: "18px", marginBottom: "20px", border: "1px solid rgba(255,255,255,0.06)" }}>
            <div style={{ color: "#a7f3d0", fontSize: "14px", fontWeight: "700", marginBottom: "6px" }}>REASONING REQUIREMENT:</div>
            <div style={{ color: "#f8fafc", fontSize: "16px", lineHeight: "1.5" }}>
              Requires multi-step chain of thought calculation across 10 distinct choices to prevent guessing and memory lookup.
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px", color: "#4ade80", fontSize: "15px", fontWeight: "700" }}>
            <div>✔ Eliminates Random Lucky Guesses (10% Base)</div>
            <div>✔ Forces Complex Multi-Step Proofs</div>
            <div>✔ True Frontier Separation (60% to 75% Range)</div>
          </div>
        </div>
      </div>
    </CyberCanvas>
  );
};
