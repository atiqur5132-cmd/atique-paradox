import React from "react";
import { useCurrentFrame, spring, useVideoConfig, interpolate } from "remotion";
import { CyberCanvas } from "../components/CyberCanvas";
import { CheckCircle2, Bell, ThumbsUp, Sparkles, ShieldCheck } from "lucide-react";

export const Scene14OutroChecklist: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaSpring = spring({ frame: frame - 15, fps, config: { damping: 12 } });

  return (
    <CyberCanvas primaryGlow="#10b981" secondaryGlow="#38bdf8">
      {/* Main Container */}
      <div
        style={{
          position: "absolute",
          top: "48%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
          width: "1480px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <h1
          style={{
            fontSize: "60px",
            fontWeight: "900",
            letterSpacing: "-1.5px",
            margin: "0 0 20px 0",
            background: "linear-gradient(180deg, #ffffff 40%, #94a3b8 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          YOUR 3-POINT AI BENCHMARK FILTER
        </h1>

        {/* 3 Checklist Items */}
        <div style={{ display: "flex", gap: "24px", width: "100%", marginBottom: "36px" }}>
          {[
            { tag: "FOR CODING & AGENTS", title: "SWE-bench Verified", desc: "Look for >70% on real multi-file GitHub bugs", color: "#10b981" },
            { tag: "FOR RAW REASONING", title: "GPQA Diamond", desc: "Look for >65% on PhD Google-proof physics & bio", color: "#38bdf8" },
            { tag: "FOR UNCHEATED BENCH", title: "LiveBench / Arena", desc: "Look for monthly refresh and Elo ranking", color: "#a855f7" },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                background: "rgba(15, 23, 42, 0.85)",
                border: `2px solid ${item.color}66`,
                borderRadius: "20px",
                padding: "24px",
                textAlign: "left",
              }}
            >
              <div style={{ color: item.color, fontSize: "13px", fontWeight: "800", marginBottom: "8px" }}>
                {item.tag}
              </div>
              <div style={{ fontSize: "24px", fontWeight: "900", color: "#ffffff", marginBottom: "6px" }}>
                ✔ {item.title}
              </div>
              <div style={{ color: "#94a3b8", fontSize: "14px" }}>{item.desc}</div>
            </div>
          ))}
        </div>

        {/* Subscribe & Like CTA */}
        <div
          style={{
            display: "flex",
            gap: "24px",
            transform: `scale(${interpolate(ctaSpring, [0, 1], [0.8, 1])})`,
            opacity: interpolate(ctaSpring, [0, 1], [0, 1]),
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              background: "#ef4444",
              color: "#ffffff",
              padding: "18px 36px",
              borderRadius: "16px",
              fontSize: "22px",
              fontWeight: "800",
              boxShadow: "0 10px 30px rgba(239, 68, 68, 0.5)",
            }}
          >
            <Bell size={24} />
            <span>SUBSCRIBE FOR DEEP AI REASONING</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              background: "rgba(255, 255, 255, 0.1)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              color: "#ffffff",
              padding: "18px 32px",
              borderRadius: "16px",
              fontSize: "22px",
              fontWeight: "700",
              backdropFilter: "blur(12px)",
            }}
          >
            <ThumbsUp size={24} />
            <span>LIKE & SHARE</span>
          </div>
        </div>
      </div>
    </CyberCanvas>
  );
};
