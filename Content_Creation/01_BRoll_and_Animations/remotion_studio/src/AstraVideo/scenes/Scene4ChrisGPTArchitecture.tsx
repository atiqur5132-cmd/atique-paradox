import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { CyberBackground } from "../components/CyberBackground";
import { TweetCard } from "../components/TweetCard";
import { Cpu, Network, RefreshCw, GitBranch } from "lucide-react";

export const Scene4ChrisGPTArchitecture: React.FC = () => {
  const frame = useCurrentFrame();

  const pulse = interpolate(Math.sin(frame / 12), [-1, 1], [0.8, 1.2]);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      <CyberBackground glowColor="#8b5cf6" />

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
        LEAK #2 · DUAL-PROJECT ARCHITECTURE (DOUG vs ASTRA)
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
        {/* Left: ChrisGPT Tweet */}
        <TweetCard
          name="ChrisGPT"
          handle="@ChrisGPT"
          avatarText="CG"
          avatarBg="#10b981"
          content="OpenAI roadmap clarification: Project Doug is the massive foundational pre-training model (10T+ params base). Astra is the specialized test-time compute & recursive reasoning engine built on top. Self-correcting search is integrated at inference."
          highlightWords={["Project", "Doug", "Astra", "test-time", "compute", "recursive", "reasoning", "Self-correcting"]}
          stats={{ replies: "532", reposts: "3.4K", likes: "19.2K", views: "1.4M" }}
          width={740}
        />

        {/* Right: Interactive Dual-Engine Architecture Diagram */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          {/* Top Engine: Project Doug */}
          <div
            style={{
              background: "rgba(30, 27, 46, 0.85)",
              border: "1px solid rgba(139, 92, 246, 0.5)",
              borderRadius: "20px",
              padding: "28px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.5), 0 0 30px rgba(139, 92, 246, 0.2)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <Cpu size={28} color="#a78bfa" />
                <span style={{ fontSize: "24px", fontWeight: "800", color: "#f8fafc" }}>PROJECT DOUG</span>
              </div>
              <span style={{ background: "rgba(139, 92, 246, 0.2)", color: "#c4b5fd", padding: "4px 12px", borderRadius: "6px", fontSize: "14px", fontWeight: "700" }}>FOUNDATIONAL BASE</span>
            </div>
            <p style={{ color: "#cbd5e1", fontSize: "16px", margin: "0 0 12px 0" }}>
              Massive multi-modal world knowledge layer (~10 Trillion Parameters).
            </p>
            <div style={{ color: "#a78bfa", fontSize: "14px", fontWeight: "600" }}>
              • Dense World Model · Universal Multimodal Embeddings
            </div>
          </div>

          {/* Connection Bridge */}
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "12px", color: "#64748b" }}>
            <div style={{ width: "80px", height: "2px", background: "rgba(255,255,255,0.1)" }} />
            <span style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "2px", color: "#38bdf8" }}>TEST-TIME COMPUTE INTERCONNECT</span>
            <div style={{ width: "80px", height: "2px", background: "rgba(255,255,255,0.1)" }} />
          </div>

          {/* Bottom Engine: Project Astra */}
          <div
            style={{
              background: "rgba(6, 78, 59, 0.6)",
              border: "2px solid #10b981",
              borderRadius: "20px",
              padding: "28px",
              boxShadow: `0 15px 35px rgba(0,0,0,0.6), 0 0 ${40 * pulse}px rgba(16, 185, 129, 0.4)`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <RefreshCw size={28} color="#34d399" />
                <span style={{ fontSize: "24px", fontWeight: "900", color: "#ffffff" }}>PROJECT ASTRA</span>
              </div>
              <span style={{ background: "#10b981", color: "#064e3b", padding: "4px 12px", borderRadius: "6px", fontSize: "14px", fontWeight: "900" }}>REASONING ENGINE</span>
            </div>
            <p style={{ color: "#e2e8f0", fontSize: "16px", margin: "0 0 12px 0" }}>
              Recursive logic simulation, test-time tree search, and live self-correcting synthesis.
            </p>
            <div style={{ color: "#34d399", fontSize: "14px", fontWeight: "700" }}>
              ✔ Autonomous Verification · Real-Time Dynamic Search Integration
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
