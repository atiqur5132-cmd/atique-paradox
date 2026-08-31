import React from "react";
import { useCurrentFrame } from "remotion";
import { CyberCanvas } from "../components/CyberCanvas";
import { Database, AlertTriangle, FileSpreadsheet, Brain } from "lucide-react";

export const Scene12Contamination: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <CyberCanvas primaryGlow="#ef4444" secondaryGlow="#e11d48">
      {/* Top Header */}
      <div style={{ position: "absolute", top: "45px", width: "100%", textAlign: "center" }}>
        <div style={{ color: "#f43f5e", fontSize: "16px", fontWeight: "800", letterSpacing: "2px", marginBottom: "8px" }}>
          THE BIGGEST CONTROVERSY IN ARTIFICIAL INTELLIGENCE
        </div>
        <h2 style={{ fontSize: "52px", fontWeight: "900", color: "#ffffff", margin: "0 0 8px 0" }}>
          BENCHMARK CONTAMINATION & CHEATING
        </h2>
        <div style={{ color: "#94a3b8", fontSize: "18px" }}>
          The difference between true intelligence vs finding the exam answer key
        </div>
      </div>

      {/* Full-Screen Split Visualizer */}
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
        {/* Contaminated / Memorized Model */}
        <div
          style={{
            flex: 1,
            background: "rgba(30, 10, 15, 0.85)",
            border: "2px solid #ef4444",
            borderRadius: "24px",
            padding: "36px",
            boxShadow: "0 25px 50px rgba(0,0,0,0.8), 0 0 40px rgba(239, 68, 68, 0.2)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
            <FileSpreadsheet size={32} color="#f87171" />
            <span style={{ fontSize: "26px", fontWeight: "900", color: "#f87171" }}>LEAKED EXAM MEMORIZATION</span>
          </div>
          <div style={{ background: "rgba(0,0,0,0.4)", padding: "20px", borderRadius: "12px", color: "#cbd5e1", fontSize: "16px", lineHeight: "1.6", marginBottom: "20px" }}>
            Benchmark questions leaked directly into the training corpus of billions of web pages. The model isn't solving math; it's reciting a saved answer key.
          </div>
          <div style={{ color: "#ef4444", fontSize: "16px", fontWeight: "800" }}>
            ❌ Fails immediately when questions are modified by 1 variable
          </div>
        </div>

        {/* Uncontaminated Reasoning Engine */}
        <div
          style={{
            flex: 1,
            background: "rgba(6, 78, 59, 0.5)",
            border: "2px solid #10b981",
            borderRadius: "24px",
            padding: "36px",
            boxShadow: "0 25px 50px rgba(0,0,0,0.8), 0 0 40px rgba(16, 185, 129, 0.2)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
            <Brain size={32} color="#34d399" />
            <span style={{ fontSize: "26px", fontWeight: "900", color: "#34d399" }}>GENUINE REASONING</span>
          </div>
          <div style={{ background: "rgba(0,0,0,0.4)", padding: "20px", borderRadius: "12px", color: "#cbd5e1", fontSize: "16px", lineHeight: "1.6", marginBottom: "20px" }}>
            Dynamically computes step-by-step logic, verifies proofs, and generates novel code solutions on never-before-seen problems.
          </div>
          <div style={{ color: "#34d399", fontSize: "16px", fontWeight: "800" }}>
            ✔ Solves novel zero-shot problems with 100% mathematical consistency
          </div>
        </div>
      </div>
    </CyberCanvas>
  );
};
