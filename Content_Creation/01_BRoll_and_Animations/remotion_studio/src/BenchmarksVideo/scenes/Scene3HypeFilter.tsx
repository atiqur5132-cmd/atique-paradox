import React from "react";
import { useCurrentFrame, spring, useVideoConfig, interpolate } from "remotion";
import { CyberCanvas } from "../components/CyberCanvas";
import { Filter, CheckCircle2, ShieldCheck, Zap } from "lucide-react";

export const Scene3HypeFilter: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const steps = [
    { num: "01", title: "CODING & AGENTS", metric: "SWE-bench Verified", desc: "Real GitHub multi-file bug resolution vs simple script trivia.", color: "#10b981" },
    { num: "02", title: "RAW SCIENTIFIC REASONING", metric: "GPQA Diamond", desc: "PhD-level Google-proof questions that search engines fail.", color: "#38bdf8" },
    { num: "03", title: "UNCHEATED INTELLIGENCE", metric: "LiveBench", desc: "Continuously updated monthly tasks to defeat memory cheating.", color: "#a855f7" },
  ];

  return (
    <CyberCanvas primaryGlow="#10b981" secondaryGlow="#38bdf8">
      {/* Top Header */}
      <div style={{ position: "absolute", top: "50px", width: "100%", textAlign: "center" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            background: "rgba(16, 185, 129, 0.15)",
            border: "1px solid rgba(16, 185, 129, 0.4)",
            padding: "8px 20px",
            borderRadius: "999px",
            color: "#34d399",
            fontSize: "15px",
            fontWeight: "800",
            letterSpacing: "2px",
            marginBottom: "12px",
          }}
        >
          <Filter size={18} /> THE 3-STEP HYPE DETECTOR BLUEPRINT
        </div>
        <h2 style={{ fontSize: "50px", fontWeight: "900", color: "#ffffff", margin: 0 }}>
          How to Spot Real AI Intelligence in 10 Seconds
        </h2>
      </div>

      {/* 3 Full-Screen Pillars */}
      <div
        style={{
          position: "absolute",
          top: "54%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          display: "flex",
          gap: "36px",
          width: "1580px",
        }}
      >
        {steps.map((s, i) => {
          const cardSpring = spring({ frame: frame - i * 12, fps, config: { damping: 14 } });
          const translateY = interpolate(cardSpring, [0, 1], [80, 0]);
          const opacity = interpolate(cardSpring, [0, 1], [0, 1]);

          return (
            <div
              key={i}
              style={{
                flex: 1,
                background: "rgba(15, 23, 42, 0.85)",
                border: `2px solid ${s.color}66`,
                borderRadius: "24px",
                padding: "40px 32px",
                backdropFilter: "blur(20px)",
                boxShadow: `0 25px 50px rgba(0,0,0,0.7), 0 0 35px ${s.color}22`,
                transform: `translateY(${translateY}px)`,
                opacity,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                <span style={{ fontSize: "40px", fontWeight: "900", color: s.color, opacity: 0.8 }}>
                  {s.num}
                </span>
                <span style={{ background: `${s.color}22`, color: s.color, padding: "6px 14px", borderRadius: "8px", fontSize: "14px", fontWeight: "800" }}>
                  {s.title}
                </span>
              </div>

              <div style={{ fontSize: "30px", fontWeight: "900", color: "#f8fafc", marginBottom: "16px" }}>
                {s.metric}
              </div>

              <p style={{ color: "#cbd5e1", fontSize: "18px", lineHeight: "1.6", margin: 0 }}>
                {s.desc}
              </p>
            </div>
          );
        })}
      </div>
    </CyberCanvas>
  );
};
