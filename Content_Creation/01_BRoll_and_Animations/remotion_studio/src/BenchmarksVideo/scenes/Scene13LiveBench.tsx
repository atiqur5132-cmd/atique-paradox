import React from "react";
import { useCurrentFrame } from "remotion";
import { CyberCanvas } from "../components/CyberCanvas";
import { Calendar, RefreshCw, ShieldCheck, Zap } from "lucide-react";

export const Scene13LiveBench: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <CyberCanvas primaryGlow="#38bdf8" secondaryGlow="#10b981">
      {/* Top Header */}
      <div style={{ position: "absolute", top: "45px", width: "100%", textAlign: "center" }}>
        <h2 style={{ fontSize: "52px", fontWeight: "900", color: "#ffffff", margin: "0 0 8px 0" }}>
          THE SOLUTION: DYNAMIC LIVE BENCHMARKS
        </h2>
        <div style={{ color: "#94a3b8", fontSize: "18px" }}>
          LiveBench & LiveCodeBench continuously refresh questions monthly
        </div>
      </div>

      {/* Full-Screen Live Ticker Card */}
      <div
        style={{
          position: "absolute",
          top: "54%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "1500px",
          background: "rgba(15, 23, 42, 0.85)",
          border: "2px solid rgba(56, 189, 248, 0.4)",
          borderRadius: "24px",
          padding: "44px",
          boxShadow: "0 25px 50px rgba(0,0,0,0.8), 0 0 50px rgba(56, 189, 248, 0.2)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <Calendar size={36} color="#38bdf8" />
            <div>
              <div style={{ fontSize: "28px", fontWeight: "900", color: "#f8fafc" }}>LIVEBENCH.AI ENGINE</div>
              <div style={{ color: "#38bdf8", fontSize: "14px", fontWeight: "700" }}>● MONTHLY UNCHEATED DATASET REFRESH</div>
            </div>
          </div>
          <span style={{ background: "rgba(34, 197, 94, 0.2)", color: "#4ade80", padding: "6px 16px", borderRadius: "8px", fontSize: "14px", fontWeight: "800" }}>
            ZERO CONTAMINATION GUARANTEE
          </span>
        </div>

        {/* 3 Pillars of LiveBench */}
        <div style={{ display: "flex", gap: "24px" }}>
          {[
            { title: "RECENT NEWS PROBLEMS", desc: "Generated from events occurring after training cutoff dates.", color: "#38bdf8" },
            { title: "NEW GITHUB COMMITS", desc: "Problems extracted from fresh pull requests and novel APIs.", color: "#10b981" },
            { title: "DYNAMIC MATH PROOFS", desc: "Algorithmic variable scrambling so memorization is impossible.", color: "#a855f7" },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                background: "rgba(0,0,0,0.4)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "16px",
                padding: "24px",
              }}
            >
              <div style={{ fontSize: "18px", fontWeight: "800", color: item.color, marginBottom: "8px" }}>
                {item.title}
              </div>
              <div style={{ color: "#cbd5e1", fontSize: "15px", lineHeight: "1.5" }}>
                {item.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </CyberCanvas>
  );
};
