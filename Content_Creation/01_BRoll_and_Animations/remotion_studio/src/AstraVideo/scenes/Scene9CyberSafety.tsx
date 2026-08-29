import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { CyberBackground } from "../components/CyberBackground";
import { TweetCard } from "../components/TweetCard";
import { ShieldAlert, Lock, AlertTriangle, CheckCircle2 } from "lucide-react";

export const Scene9CyberSafety: React.FC = () => {
  const frame = useCurrentFrame();

  const pulse = interpolate(Math.sin(frame / 10), [-1, 1], [0.85, 1.15]);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      <CyberBackground glowColor="#ef4444" />

      {/* Top Breadcrumb */}
      <div
        style={{
          position: "absolute",
          top: "40px",
          left: "60px",
          color: "#94a3b8",
          fontSize: "16px",
          fontWeight: "600",
          letterSpacing: "1px",
        }}
      >
        WHY THE DELAY? · CYBERSECURITY & PREPAREDNESS SAFETY AUDIT
      </div>

      <div
        style={{
          position: "absolute",
          top: "52%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          display: "flex",
          gap: "48px",
          width: "1620px",
          alignItems: "center",
        }}
      >
        {/* Left: Mr. Salio Tweet */}
        <TweetCard
          name="Mr. Salio"
          handle="@Mr_Salio"
          avatarText="MS"
          avatarBg="#dc2626"
          content="Regarding the Astra delay: OpenAI halted public rollout specifically to clear Level-3 Cybersecurity Thresholds. Because it possesses autonomous exploit detection & self-executing network tools, government & safety teams had to stress-test alignment."
          highlightWords={["Astra", "delay", "halted", "Level-3", "Cybersecurity", "Thresholds", "autonomous", "exploit", "detection", "safety"]}
          stats={{ replies: "480", reposts: "3.1K", likes: "18.6K", views: "1.2M" }}
          width={740}
        />

        {/* Right: Level 3 Cybersecurity Warning Shield */}
        <div
          style={{
            flex: 1,
            background: "rgba(30, 10, 15, 0.85)",
            border: "2px solid rgba(239, 68, 68, 0.5)",
            borderRadius: "24px",
            padding: "36px",
            boxShadow: `0 25px 50px rgba(0,0,0,0.8), 0 0 ${50 * pulse}px rgba(239, 68, 68, 0.3)`,
          }}
        >
          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <ShieldAlert size={36} color="#ef4444" />
              <div>
                <div style={{ fontSize: "24px", fontWeight: "900", color: "#ffffff" }}>LEVEL-3 SAFETY THRESHOLD</div>
                <div style={{ fontSize: "14px", color: "#f87171" }}>OpenAI Preparedness Framework</div>
              </div>
            </div>
            <span style={{ background: "rgba(239, 68, 68, 0.2)", color: "#fca5a5", padding: "6px 14px", borderRadius: "8px", fontSize: "13px", fontWeight: "800" }}>
              AUDIT STATUS: FINAL CLEARANCE
            </span>
          </div>

          {/* Audit Checklist */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {[
              { label: "Autonomous Cyber-Exploit Containment", status: "CLEARED", color: "#4ade80" },
              { label: "Critical Infrastructure Interaction Sandboxing", status: "VERIFIED", color: "#4ade80" },
              { label: "Recursive Prompt Injection Immunity", status: "PASS (99.8%)", color: "#4ade80" },
              { label: "Commercial API & Enterprise Tier Staging", status: "READY FOR LAUNCH", color: "#38bdf8" },
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "14px 20px",
                  background: "rgba(0,0,0,0.4)",
                  borderRadius: "12px",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <span style={{ color: "#e2e8f0", fontSize: "16px", fontWeight: "600" }}>{item.label}</span>
                <span style={{ color: item.color, fontSize: "14px", fontWeight: "800" }}>{item.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
