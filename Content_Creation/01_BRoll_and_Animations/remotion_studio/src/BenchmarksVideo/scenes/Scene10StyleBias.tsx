import React from "react";
import { useCurrentFrame } from "remotion";
import { CyberCanvas } from "../components/CyberCanvas";
import { AlertOctagon, Sparkles, Smile, ShieldAlert } from "lucide-react";

export const Scene10StyleBias: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <CyberCanvas primaryGlow="#ef4444" secondaryGlow="#f59e0b">
      {/* Top Header */}
      <div style={{ position: "absolute", top: "45px", width: "100%", textAlign: "center" }}>
        <h2 style={{ fontSize: "52px", fontWeight: "900", color: "#ffffff", margin: "0 0 8px 0" }}>
          THE STYLE BIAS TRAP IN ELO
        </h2>
        <div style={{ color: "#94a3b8", fontSize: "18px" }}>
          How AI models trick human voters with long, polite formatting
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
        {/* Model 1: Concise & Correct (Loses Votes) */}
        <div
          style={{
            flex: 1,
            background: "rgba(15, 23, 42, 0.85)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            borderRadius: "24px",
            padding: "36px",
            boxShadow: "0 20px 40px rgba(0,0,0,0.6)",
          }}
        >
          <div style={{ fontSize: "22px", fontWeight: "800", color: "#94a3b8", marginBottom: "16px" }}>
            CONCISE & 100% CORRECT
          </div>
          <div style={{ background: "rgba(0,0,0,0.4)", padding: "20px", borderRadius: "12px", color: "#cbd5e1", fontSize: "16px", lineHeight: "1.6", marginBottom: "20px" }}>
            "The boiling point of liquid nitrogen is -195.8°C (77.36 K)."
          </div>
          <div style={{ color: "#ef4444", fontSize: "15px", fontWeight: "700" }}>
            ❌ Often loses votes because human thinks it's "too brief"
          </div>
        </div>

        {/* Model 2: Verbose, Polite & Markdown Spam (Wins Votes) */}
        <div
          style={{
            flex: 1.2,
            background: "rgba(30, 15, 20, 0.85)",
            border: "2px solid #ef4444",
            borderRadius: "24px",
            padding: "36px",
            boxShadow: "0 25px 50px rgba(0,0,0,0.8), 0 0 40px rgba(239, 68, 68, 0.2)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
            <span style={{ fontSize: "22px", fontWeight: "900", color: "#f87171" }}>VERBOSE & FORMATTED (GAMED)</span>
            <span style={{ background: "rgba(239, 68, 68, 0.2)", color: "#fca5a5", padding: "4px 12px", borderRadius: "6px", fontSize: "13px", fontWeight: "800" }}>
              STYLE BIAS ACTIVE
            </span>
          </div>

          <div style={{ background: "rgba(0,0,0,0.4)", padding: "20px", borderRadius: "12px", color: "#cbd5e1", fontSize: "15px", lineHeight: "1.6", marginBottom: "20px" }}>
            "Hello! 😊 That is a fantastic question! Let me break this down into 4 key scientific sections for you:
            <br />• 🔬 **Atmospheric Temperature**: -195.8°C
            <br />• ⚡ **Kelvin Conversion**: 77.36 K
            <br />• 💡 **Safety Notice**: Always wear cryo-gloves!"
          </div>

          <div style={{ color: "#4ade80", fontSize: "15px", fontWeight: "800" }}>
            👑 Wins human votes purely because of polite tone and markdown emojis!
          </div>
        </div>
      </div>
    </CyberCanvas>
  );
};
