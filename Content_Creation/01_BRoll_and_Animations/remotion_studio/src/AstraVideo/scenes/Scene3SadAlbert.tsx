import React from "react";
import { useCurrentFrame } from "remotion";
import { CyberBackground } from "../components/CyberBackground";
import { TweetCard } from "../components/TweetCard";
import { Terminal, Check, ShieldCheck } from "lucide-react";

export const Scene3SadAlbert: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      <CyberBackground glowColor="#3b82f6" />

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
        LEAK #1 · ARCHITECTURE & REASONING SAFETY TESTS
      </div>

      <div
        style={{
          position: "absolute",
          top: "52%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          display: "flex",
          gap: "48px",
          width: "1600px",
          alignItems: "center",
        }}
      >
        {/* Left: Authentic Tweet Card */}
        <TweetCard
          name="Sad Albert"
          handle="@SadAlbert10"
          avatarText="SA"
          avatarBg="#8b5cf6"
          content="OpenAI internal evaluations for Astra are wild. Zero-shot multi-file full-stack generation with essentially zero hallucinations across 50k tokens. It maintains perfect state synchronization across complex backend models."
          highlightWords={["Zero-shot", "multi-file", "zero", "hallucinations", "state", "synchronization"]}
          stats={{ replies: "214", reposts: "1.2K", likes: "8.9K", views: "680K" }}
          width={760}
        />

        {/* Right: Live Terminal Code Breakdown */}
        <div
          style={{
            flex: 1,
            background: "#090d16",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            borderRadius: "24px",
            overflow: "hidden",
            boxShadow: "0 25px 50px rgba(0,0,0,0.8), 0 0 40px rgba(59, 130, 246, 0.15)",
          }}
        >
          {/* Terminal Window Bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "16px 24px",
              background: "#0f172a",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#ef4444" }} />
              <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#f59e0b" }} />
              <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#10b981" }} />
              <span style={{ color: "#94a3b8", fontSize: "14px", marginLeft: "12px", fontWeight: "600" }}>
                astra_evaluator_stdout.log
              </span>
            </div>
            <span style={{ color: "#10b981", fontSize: "13px", fontWeight: "700" }}>● STREAMING 220 TOKENS/SEC</span>
          </div>

          {/* Terminal Output Body */}
          <div style={{ padding: "28px", fontFamily: "monospace", fontSize: "16px", lineHeight: "1.7", color: "#94a3b8" }}>
            <p style={{ color: "#38bdf8", margin: "0 0 12px 0" }}>
              &gt; [ASTRA_CORE] Initializing multi-file architecture synthesis...
            </p>
            <div style={{ color: "#e2e8f0", background: "rgba(255,255,255,0.03)", padding: "16px", borderRadius: "10px", marginBottom: "16px" }}>
              <div>✔ Backend Microservice (Rust / Actix) : <span style={{ color: "#4ade80" }}>COMPILED (0 errors)</span></div>
              <div>✔ Vector State Database Sync          : <span style={{ color: "#4ade80" }}>VERIFIED</span></div>
              <div>✔ Frontend React 19 State Container    : <span style={{ color: "#4ade80" }}>ZERO SYNTAX CONFLICTS</span></div>
            </div>
            <div style={{ display: "flex", gap: "12px", color: "#a5b4fc", fontSize: "14px", marginTop: "16px" }}>
              <span style={{ background: "rgba(99,102,241,0.2)", padding: "4px 10px", borderRadius: "6px" }}>Tokens: 48,290</span>
              <span style={{ background: "rgba(16,185,129,0.2)", padding: "4px 10px", borderRadius: "6px", color: "#4ade80" }}>Hallucination Rate: &lt; 0.01%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
